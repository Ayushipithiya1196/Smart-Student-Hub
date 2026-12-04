import Activity from '../models/Activity.js';
import Opportunity from '../models/Opportunity.js';
import { generateEmbedding, cosineSimilarity } from '../utils/vectorUtils.js';

export const buildActivityVectorText = (doc) =>
  `${doc.title || ''} ${doc.category || ''} ${doc.organization || ''} ${doc.achievementLevel || ''} ${
    Array.isArray(doc.skills) ? doc.skills.join(' ') : doc.skills || ''
  } ${doc.description || ''}`;

export const buildOpportunityVectorText = (doc) =>
  `${doc.title || ''} ${doc.category || ''} ${doc.organization || ''} ${doc.location || ''} ${doc.eligibility || ''} ${doc.description || ''}`;

/**
 * Queries MongoDB Atlas Vector Search ($vectorSearch) first,
 * and falls back to in-process cosine similarity if running on local MongoDB without Atlas Search.
 */
export const semanticVectorSearch = async ({ queryText, studentId = null, limit = 4 }) => {
  const queryVector = await generateEmbedding(queryText);

  let matchedActivities = [];
  let matchedOpportunities = [];
  let searchEngine = 'MongoDB Atlas $vectorSearch';

  // 1. Try MongoDB Atlas $vectorSearch for Activities
  try {
    const pipeline = [
      {
        $vectorSearch: {
          index: process.env.ATLAS_VECTOR_INDEX || 'vector_index',
          path: 'embedding',
          queryVector,
          numCandidates: 50,
          limit: studentId ? 15 : limit,
        },
      },
      {
        $project: {
          embedding: 0,
          score: { $meta: 'vectorSearchScore' },
        },
      },
    ];

    const results = await Activity.aggregate(pipeline);
    matchedActivities = studentId
      ? results.filter((a) => a.student?.toString() === studentId.toString()).slice(0, limit)
      : results.slice(0, limit);
  } catch {
    searchEngine = 'MongoDB Vector Cosine Fallback';
    const filter = studentId ? { student: studentId } : {};
    const allActs = await Activity.find(filter).select('+embedding').limit(100);
    matchedActivities = allActs
      .map((doc) => {
        const obj = doc.toObject();
        const emb = obj.embedding;
        delete obj.embedding;
        return { ...obj, score: Number(cosineSimilarity(queryVector, emb).toFixed(4)) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  // 2. Try MongoDB Atlas $vectorSearch for Opportunities
  try {
    const oppPipeline = [
      {
        $vectorSearch: {
          index: process.env.ATLAS_OPP_VECTOR_INDEX || 'opportunity_vector_index',
          path: 'embedding',
          queryVector,
          numCandidates: 30,
          limit,
        },
      },
      {
        $project: {
          embedding: 0,
          score: { $meta: 'vectorSearchScore' },
        },
      },
    ];
    matchedOpportunities = await Opportunity.aggregate(oppPipeline);
  } catch {
    const allOpps = await Opportunity.find({ isActive: true }).select('+embedding').limit(50);
    matchedOpportunities = allOpps
      .map((doc) => {
        const obj = doc.toObject();
        const emb = obj.embedding;
        delete obj.embedding;
        return { ...obj, score: Number(cosineSimilarity(queryVector, emb).toFixed(4)) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  return {
    searchEngine,
    dimensions: queryVector.length,
    matchedActivities,
    matchedOpportunities,
  };
};

/**
 * Backfill / re-index embeddings on all existing MongoDB documents
 */
export const reindexAllEmbeddings = async () => {
  const activities = await Activity.find({});
  for (const act of activities) {
    act.embedding = await generateEmbedding(buildActivityVectorText(act));
    await act.save();
  }

  const opportunities = await Opportunity.find({});
  for (const opp of opportunities) {
    opp.embedding = await generateEmbedding(buildOpportunityVectorText(opp));
    await opp.save();
  }

  return {
    activitiesIndexed: activities.length,
    opportunitiesIndexed: opportunities.length,
  };
};
