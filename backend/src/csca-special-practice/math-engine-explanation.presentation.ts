/** Hide only the frozen engine's serialized restriction-audit appendix.
 * Keep the stored explanation, admission hash and mathematical answer intact.
 * Unknown/malformed blocks are preserved for review rather than guessed at.
 */
export function studentMathExplanation(explanation: string) {
  return explanation.replace(/Effective restriction witnesses:\s*(\[[\s\S]*?\])\.\s*(?=The final set is )/g, (block, serialized: string) => {
    try {
      const witnesses: unknown = JSON.parse(serialized.replace(/\\"/g, '"'));
      const allowed = new Set(['omitted', 'relaxedSet', 'witness', 'parameter', 'value']);
      if (!Array.isArray(witnesses) || !witnesses.length || !witnesses.every(value =>
        value && typeof value === 'object' && typeof value.omitted === 'string'
        && Object.keys(value).every(key => allowed.has(key))
        && Object.values(value).every(entry => typeof entry === 'string')
      )) return block;
      return '';
    } catch { return block; }
  });
}
