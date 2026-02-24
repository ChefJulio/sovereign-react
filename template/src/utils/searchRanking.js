/**
 * Rank items against a search query using weighted scoring.
 * Returns an array of item objects sorted by relevance (highest first).
 * Items with no match are excluded.
 *
 * Scoring tiers (additive):
 *   100 - Exact name match
 *    60 - A word in the item name matches a query word exactly
 *    40 - Name starts with the query
 *    25 - Name contains the query as a substring
 *    15 - Tag exact match (a tag equals a query word)
 *     8 - Tag partial match (a tag contains the full query)
 *     5 - Description contains the query
 *
 * Tiebreak: shorter item names first (more specific items rank higher).
 *
 * @param {Array} items  - Array of item objects ({ name, description, tags })
 * @param {string} query - Raw search query
 * @returns {Array}      - Matched items sorted by relevance
 */
export function rankItems(items, query) {
  if (!query || !query.trim()) return [];

  const q = query.toLowerCase().trim();
  const qWords = q.split(/\s+/);

  return items
    .map(item => {
      const nameLower = item.name.toLowerCase();
      const nameWords = nameLower.split(/[\s/&+\-]+/);
      const descLower = item.description.toLowerCase();
      const tagsLower = item.tags.map(t => t.toLowerCase());
      let score = 0;

      // Tier 1: Exact name match
      if (nameLower === q) score += 100;

      // Tier 2: A word in the name matches a query word exactly
      if (qWords.some(qw => nameWords.includes(qw))) score += 60;

      // Tier 3: Name starts with the query
      if (nameLower.startsWith(q)) score += 40;

      // Tier 4: Name contains the query as a substring
      if (nameLower.includes(q)) score += 25;

      // Tier 5: Tag exact match
      if (qWords.some(qw => tagsLower.includes(qw))) score += 15;

      // Tier 6: Tag partial match
      if (tagsLower.some(tag => tag.includes(q))) score += 8;

      // Tier 7: Description contains the query
      if (descLower.includes(q)) score += 5;

      return { item, score };
    })
    .filter(r => r.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.name.length - b.item.name.length;
    })
    .map(r => r.item);
}
