import { useEffect, useState } from "react";
import { Fine } from "../types/fine";

const API_URL = "http://localhost:5200/api";

export function useFines(fineType: string) {
  const [fines, setFines] = useState<Fine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Cancels this request if the filter changes before it finishes
    const abortController = new AbortController();

    const fetchFines = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (fineType) {
          params.set("fineType", fineType);
        }

        const response = await fetch(`${API_URL}/fines?${params}`, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(response.statusText);
        }

        const raw = await response.json();
        const fines = raw.map((fine: any) => ({
          ...fine,
          fineDate: new Date(fine.fineDate),
        }));

        setFines(fines);
      } catch (err) {
        if (abortController.signal.aborted) return;
        console.error(err);
        setError("Failed to fetch fines");
      } finally {
        if (!abortController.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFines();

    return () => abortController.abort();
  }, [fineType]);

  return { fines, loading, error };
}
