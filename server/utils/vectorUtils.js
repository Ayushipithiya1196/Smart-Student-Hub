const VECTOR_DIM = 768;

// Domain-keyword groups to give deterministic embeddings meaningful semantic clusters
const CONCEPT_GROUPS = [
  ['ai', 'ml', 'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'neural', 'data science', 'nlp', 'llm', 'gemini', 'vision', 'analytics'],
  ['web', 'react', 'node', 'express', 'mongodb', 'javascript', 'typescript', 'html', 'css', 'frontend', 'backend', 'fullstack', 'api'],
  ['cloud', 'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'devops', 'terraform', 'ci/cd', 'serverless', 'microservices'],
  ['hackathon', 'competition', 'contest', 'winner', 'prize', 'coding', 'ctf', 'security', 'cyber'],
  ['internship', 'job', 'industry', 'training', 'software', 'engineer', 'developer', 'placement'],
  ['community', 'volunteer', 'nss', 'social', 'outreach', 'literacy', 'service', 'club', 'leadership', 'organizer'],
  ['research', 'paper', 'conference', 'ieee', 'publication', 'journal', 'seminar', 'workshop', 'mooc', 'coursera'],
];

const hashToken = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const normalizeVector = (vec) => {
  let norm = 0;
  for (let i = 0; i < vec.length; i++) norm += vec[i] * vec[i];
  norm = Math.sqrt(norm) || 1;
  return vec.map((v) => Number((v / norm).toFixed(6)));
};

export const generateDeterministicEmbedding = (text) => {
  const vec = new Array(VECTOR_DIM).fill(0);
  const clean = (text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  const tokens = clean.split(/\s+/).filter((t) => t.length > 1);

  // Token & bigram hashing into 768-dim space
  tokens.forEach((tok, idx) => {
    const h1 = hashToken(tok) % VECTOR_DIM;
    const h2 = hashToken(`${tok}_2`) % VECTOR_DIM;
    vec[h1] += 1.0;
    vec[h2] += 0.5;
    if (idx < tokens.length - 1) {
      const bigram = `${tok}_${tokens[idx + 1]}`;
      vec[hashToken(bigram) % VECTOR_DIM] += 0.75;
    }
  });

  // Concept cluster boosting in dedicated sub-dimensions (0..63)
  CONCEPT_GROUPS.forEach((group, gIdx) => {
    const hits = group.reduce((cnt, kw) => (clean.includes(kw) ? cnt + 1 : cnt), 0);
    if (hits > 0) {
      const base = gIdx * 8;
      for (let k = 0; k < 8; k++) {
        vec[(base + k) % VECTOR_DIM] += hits * 1.5;
      }
    }
  });

  return normalizeVector(vec);
};

export const generateEmbedding = async (text) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && text) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'models/text-embedding-004',
            content: { parts: [{ text }] },
          }),
        }
      );
      if (res.ok) {
        const json = await res.json();
        const values = json?.embedding?.values;
        if (Array.isArray(values) && values.length === VECTOR_DIM) {
          return values;
        }
      }
    } catch {
      // Fall back to deterministic local 768-dim embedding
    }
  }
  return generateDeterministicEmbedding(text);
};

export const cosineSimilarity = (a = [], b = []) => {
  if (!a.length || !b.length || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom ? dot / denom : 0;
};

export const VECTOR_DIMENSIONS = VECTOR_DIM;
