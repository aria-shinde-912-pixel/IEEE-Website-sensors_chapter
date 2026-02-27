import { useState, useEffect } from 'react';

interface UsePayloadResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function usePayload<T>(endpoint: string): UsePayloadResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_PAYLOAD_URL ?? '';
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(`${baseUrl}${endpoint}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then(setData)
      .catch((err: unknown) => {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [endpoint]);

  return { data, loading, error };
}