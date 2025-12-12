/**
 * Line Sorter
 * Sort lines alphabetically or numerically
 *
 * Online tool: https://devtools.at/tools/line-sorter
 *
 * @packageDocumentation
 */

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Export for convenience
export default { encode, decode };
