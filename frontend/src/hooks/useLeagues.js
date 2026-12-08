import { useCallback, useEffect, useState } from 'react';
import { fetchLeagues } from '../api/leagueApi';
import { parseApiError } from '../api/client';

export function useLeagues() {
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchLeagues(controller.signal);
        setLeagues(data);
      } catch (err) {
        const parsed = parseApiError(err);
        if (!parsed.canceled) {
          setError(parsed.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();

    // Cleanup cancels in-flight HTTP requests when component unmounts or refetches
    return () => controller.abort();
  }, [reloadTick]);

  return { leagues, loading, error, refetch };
}