import { useState, useEffect, useCallback } from "react";
import type { Product } from "../types";

interface UseProductsReturn {
  data: Product[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useProducts(url:string): UseProductsReturn {
  const [data, setData] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err);
      } else {
        setError(new Error("An unknown error occurred"));
      }
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
      setTimeout(()=> fetchData(), 1000)
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
