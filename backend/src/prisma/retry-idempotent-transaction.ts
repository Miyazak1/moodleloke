// For short, idempotent DB operations only. The caller must repeat its locks,
// lease and uniqueness checks. Never wrap a request or a generator invocation.
export async function retryIdempotentTransaction<T>(
  run: () => Promise<T>,
  report: (code: string) => void
): Promise<T> {
  try {
    return await run();
  } catch (error) {
    const code = (error as { code?: unknown } | null)?.code;
    if (code !== 'P2024' && code !== 'P2028' && code !== 'P2034') throw error;
    report(code);
    return run();
  }
}
