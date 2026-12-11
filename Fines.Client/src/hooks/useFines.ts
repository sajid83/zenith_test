import { useEffect, useState } from "react";
import { Fine } from "../types/fine";

const API_URL = "http://localhost:5200/api";

export function useFines(
  fineTypes: string[],
  fineDates: string[],
  vehicleRegNo: string
) {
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
        // Repeats the parameter for each type: fineTypes=1&fineTypes=2
        fineTypes.forEach((fineType) => params.append("fineTypes", fineType));
        // Dates are sent as YYYY-MM-DD: fineDates=2026-12-08&fineDates=2026-12-09
        fineDates.forEach((fineDate) => params.append("fineDates", fineDate));
        // A single free-text value: vehicleRegNo=ABC
        if (vehicleRegNo.trim()) {
          params.set("vehicleRegNo", vehicleRegNo.trim());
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
  }, [fineTypes, fineDates, vehicleRegNo]);

  return { fines, loading, error };
}
