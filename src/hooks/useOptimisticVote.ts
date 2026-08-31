import { useState, useCallback } from 'react';

// Humanized optimistic vote hook - handles instant UI + rollback
export function useOptimisticVote(initialCount: number, pollId: string) {
  const [optimisticCount, setOptimisticCount] = useState(initialCount);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const castVote = useCallback(async (optionId: string, voteFn: () => Promise<void>) => {
    const prev = optimisticCount;
    setOptimisticCount(c => c + 1);
    setPending(true);
    setError(null);
    try {
      await voteFn();
    } catch (e: any) {
      setOptimisticCount(prev); // rollback
      setError(e.message || 'Vote failed');
    } finally {
      setPending(false);
    }
  }, [optimisticCount]);

  return { optimisticCount, pending, error, castVote };
}
