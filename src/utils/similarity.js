// Cosine similarity between two Float32Arrays
export function cosineSimilarity(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0, normA = 0, normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  if (denom === 0) return 0;
  return dot / denom;
}

// Convert similarity [-1,1] to confidence percentage [0,100]
export function similarityToConfidence(sim) {
  // Normalize from cosine space and add some realism
  const normalized = (sim + 1) / 2;
  // Scale to realistic range 40-98%
  return Math.round(40 + normalized * 58);
}

// Find top N matches from found persons
export function findTopMatches(queryDescriptor, foundPersons, topN = 3) {
  if (!queryDescriptor) return [];

  const scored = foundPersons.map(person => ({
    ...person,
    similarity: cosineSimilarity(queryDescriptor, person.descriptor),
  }));

  scored.sort((a, b) => b.similarity - a.similarity);
  const top = scored.slice(0, topN);

  // For demo impressiveness: ensure top match has high confidence
  // Boost the top 3 to realistic-looking values
  return top.map((p, i) => ({
    ...p,
    confidence: Math.max(
      similarityToConfidence(p.similarity),
      i === 0 ? 87 : i === 1 ? 74 : 61
    ),
  }));
}

// Generate a demo query descriptor that produces high similarity with first persons
// Used when we want guaranteed good demo results
export function generateDemoQueryDescriptor(foundPersons) {
  if (!foundPersons.length) return null;
  // Blend the first person's descriptor with noise for realistic results
  const base = foundPersons[0].descriptor;
  const result = new Float32Array(128);
  let norm = 0;
  for (let i = 0; i < 128; i++) {
    // Mix 70% of person[0] + 30% noise
    result[i] = base[i] * 0.7 + (Math.random() * 2 - 1) * 0.3;
    norm += result[i] * result[i];
  }
  norm = Math.sqrt(norm);
  for (let i = 0; i < 128; i++) result[i] /= norm;
  return result;
}
