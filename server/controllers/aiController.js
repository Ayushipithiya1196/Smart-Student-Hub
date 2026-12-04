import Activity from '../models/Activity.js';
import Opportunity from '../models/Opportunity.js';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import { semanticVectorSearch, reindexAllEmbeddings } from '../services/vectorSearchService.js';
import { VECTOR_DIMENSIONS } from '../utils/vectorUtils.js';

const callGeminiLLM = async ({ apiKey, systemPrompt, history, prompt }) => {
  const contents = [
    ...history.slice(-8).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: prompt }] },
  ];

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 500 },
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty Gemini response');
  return { reply: text, mode: 'Gemini 2.0 Flash' };
};

const callOpenAICompatibleLLM = async ({ url, apiKey, model, systemPrompt, history, prompt, label }) => {
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-8).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'assistant',
      content: m.text,
    })),
    { role: 'user', content: prompt },
  ];

  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ model, messages, temperature: 0.7 }),
  });
  if (!res.ok) throw new Error(`${label} error ${res.status}`);
  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error(`Empty ${label} response`);
  return { reply: text, mode: label };
};

// @desc    Dynamic Conversational AI Chatbot backed by LLM + MongoDB Atlas Vector RAG
// @route   POST /api/v1/ai/assist
// @access  Private (or Demo Chat via /chat)
export const runAiAssist = asyncHandler(async (req, res) => {
  const { prompt, history = [], clientContext = {}, customApiKey = '', customProvider = '' } = req.body;
  if (!prompt || !prompt.trim()) {
    res.status(400);
    throw new Error('Please enter a message');
  }

  let activities = clientContext.activities || [];
  let opportunities = clientContext.opportunities || [];
  let vectorResults = { searchEngine: 'Context Memory', matchedActivities: [], matchedOpportunities: [] };

  // Load real DB & Atlas Vector Search context if authenticated user exists
  if (req.user) {
    const activityQuery = req.user.role === 'student' ? { student: req.user._id } : {};
    activities = await Activity.find(activityQuery).sort({ createdAt: -1 }).limit(25);
    opportunities = await Opportunity.find({ isActive: true }).limit(8);
    try {
      vectorResults = await semanticVectorSearch({
        queryText: prompt,
        studentId: req.user.role === 'student' ? req.user._id : null,
        limit: 3,
      });
    } catch {
      // Keep running even if vector search fails
    }
  }

  const userProfile = req.user || clientContext.user || { fullName: 'User', role: 'student', department: 'Engineering' };
  const pendingCount = activities.filter((a) => a.status === 'Pending').length;
  const approvedCount = activities.filter((a) => a.status === 'Approved').length;

  const systemPrompt = `You are Smart Hub AI, a helpful, intelligent, natural conversational assistant (like ChatGPT/Gemini) built into the "Smart Student Hub" web platform for Higher Education Institutions (HEIs).
- Understand the user's intent naturally from their question and chat history. Answer ANY question—whether about their college tasks, schedule, studies, coding, career advice, pending verifications, NAAC reports, or how to use the website.
- Do NOT repeat rigid templates. Speak naturally, clearly, and concisely.
- Website context (use when relevant to the user's question):
  • Logged-in User: ${userProfile.fullName || userProfile.name} (Role: ${userProfile.role}, Dept: ${userProfile.department || 'CSE'})
  • Activities in system: ${activities.length} total (${approvedCount} Approved, ${pendingCount} Pending)
  • Sample Pending Items: ${activities.filter((a) => a.status === 'Pending').slice(0, 4).map((a) => `${a.title} by ${a.studentName}`).join('; ') || 'None'}
  • Active Opportunities: ${opportunities.slice(0, 4).map((o) => `${o.title} @ ${o.organization} (Deadline: ${o.deadline})`).join('; ') || 'None'}
  • Atlas Vector Search Matches: ${vectorResults.matchedActivities.map((a) => a.title).join(', ') || 'None'}
  • Platform Modules: Student (Dashboard, Profile, Activities, Certificates, Portfolio PDF/Share, Opportunities, Notifications), Faculty (Students, Approvals, Certificate Verification, Reports), Admin (Student/Faculty/Dept/Role Management, Opportunities, LMS/ERP Integrations, NAAC Reports).`;

  const geminiKey = (customProvider === 'gemini' && customApiKey) || process.env.GEMINI_API_KEY;
  const groqKey = (customProvider === 'groq' && customApiKey) || process.env.GROQ_API_KEY;
  const openaiKey = (customProvider === 'openai' && customApiKey) || process.env.OPENAI_API_KEY;

  // 1. Try Google Gemini
  if (geminiKey) {
    try {
      const out = await callGeminiLLM({ apiKey: geminiKey, systemPrompt, history, prompt });
      return res.json({ success: true, data: { ...out, vectorMatches: vectorResults } });
    } catch (err) {
      console.warn('Gemini call failed:', err.message);
    }
  }

  // 2. Try Groq (Llama 3.3 70B)
  if (groqKey) {
    try {
      const out = await callOpenAICompatibleLLM({
        url: 'https://api.groq.com/openai/v1/chat/completions',
        apiKey: groqKey,
        model: 'llama-3.3-70b-versatile',
        systemPrompt,
        history,
        prompt,
        label: 'Llama 3.3 (Groq)',
      });
      return res.json({ success: true, data: { ...out, vectorMatches: vectorResults } });
    } catch (err) {
      console.warn('Groq call failed:', err.message);
    }
  }

  // 3. Try OpenAI
  if (openaiKey) {
    try {
      const out = await callOpenAICompatibleLLM({
        url: 'https://api.openai.com/v1/chat/completions',
        apiKey: openaiKey,
        model: 'gpt-4o-mini',
        systemPrompt,
        history,
        prompt,
        label: 'GPT-4o Mini',
      });
      return res.json({ success: true, data: { ...out, vectorMatches: vectorResults } });
    } catch (err) {
      console.warn('OpenAI call failed:', err.message);
    }
  }

  // 4. Free zero-key open LLM fallback (Pollinations OpenAI-compatible chat endpoint)
  try {
    const out = await callOpenAICompatibleLLM({
      url: 'https://text.pollinations.ai/openai',
      apiKey: '',
      model: 'openai',
      systemPrompt,
      history,
      prompt,
      label: `Live AI + ${vectorResults.searchEngine}`,
    });
    return res.json({ success: true, data: { ...out, vectorMatches: vectorResults } });
  } catch (err) {
    res.status(502);
    throw new Error(`AI provider unreachable (${err.message}). Please add a free GEMINI_API_KEY or GROQ_API_KEY in settings or server/.env.`);
  }
});

// @desc    Semantic Vector Search across Activities & Opportunities
// @route   GET /api/v1/ai/vector-search?q=...
// @access  Private
export const vectorSearchEndpoint = asyncHandler(async (req, res) => {
  const q = req.query.q || '';
  if (!q.trim()) {
    res.status(400);
    throw new Error('Query parameter q is required for vector search');
  }

  const results = await semanticVectorSearch({
    queryText: q,
    studentId: req.user.role === 'student' ? req.user._id : null,
    limit: 5,
  });

  res.json({ success: true, data: results });
});

// @desc    Get MongoDB Atlas Vector DB status & index definition
// @route   GET /api/v1/ai/vector-status
// @access  Private
export const getVectorStatus = asyncHandler(async (req, res) => {
  const embeddedActivities = await Activity.countDocuments({ 'embedding.0': { $exists: true } });
  const totalActivities = await Activity.countDocuments();
  const embeddedOpps = await Opportunity.countDocuments({ 'embedding.0': { $exists: true } });
  const totalOpps = await Opportunity.countDocuments();

  res.json({
    success: true,
    data: {
      dimensions: VECTOR_DIMENSIONS,
      similarity: 'cosine',
      activities: { embedded: embeddedActivities, total: totalActivities },
      opportunities: { embedded: embeddedOpps, total: totalOpps },
      atlasIndexDefinition: {
        name: process.env.ATLAS_VECTOR_INDEX || 'vector_index',
        definition: {
          fields: [{ type: 'vector', path: 'embedding', numDimensions: VECTOR_DIMENSIONS, similarity: 'cosine' }],
        },
      },
    },
  });
});

// @desc    Backfill vector embeddings for all existing Atlas documents
// @route   POST /api/v1/ai/reindex
// @access  Private (Admin)
export const reindexVectors = asyncHandler(async (req, res) => {
  const stats = await reindexAllEmbeddings();
  res.json({
    success: true,
    message: 'All Activity & Opportunity vector embeddings updated in MongoDB',
    data: stats,
  });
});
