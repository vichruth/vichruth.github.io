/**
 * Binary-vector cosine similarity between two tag sets.
 * Returns |A ∩ B| / sqrt(|A| * |B|), or 0 when either set is empty.
 */
export function tagCosineSimilarity(
  a: readonly string[],
  b: readonly string[]
): number {
  const setA = new Set(a.map((t) => t.trim().toLowerCase()).filter(Boolean));
  const setB = new Set(b.map((t) => t.trim().toLowerCase()).filter(Boolean));
  if (setA.size === 0 || setB.size === 0) return 0;

  let shared = 0;
  for (const tag of setA) {
    if (setB.has(tag)) shared++;
  }
  return shared / Math.sqrt(setA.size * setB.size);
}

export function sharedTags(
  a: readonly string[],
  b: readonly string[]
): string[] {
  const setA = new Set(a.map((t) => t.trim().toLowerCase()));
  return b.filter((t) => setA.has(t.trim().toLowerCase()));
}
