import { useEffect, useState } from "react";
import type { AsyncResource } from "@/types";

/**
 * Generic data-fetching primitive. Every domain hook is a thin wrapper:
 *   export const useContacts = () => useAsync(crmService.listContacts, []);
 */
export function useAsync<T>(
  fetcher: () => Promise<T>,
  initial: T,
): AsyncResource<T> {
  const [data, setData] = useState<T>(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetcher()
      .then((result) => active && setData(result))
      .catch((e: unknown) =>
        active && setError(e instanceof Error ? e.message : "Request failed"),
      )
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, loading, error };
}
