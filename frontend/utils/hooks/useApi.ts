import { useState, useEffect } from 'react';
import { api } from '../api/client';

type ApiState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export const useApi = <T>(url: string, autoFetch = true) => {
  const [state, setState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const fetch = async () => {
    setState({ ...state, loading: true, error: null });
    try {
      const data = await api.get<T>(url);
      setState({ data, loading: false, error: null });
    } catch (error: any) {
      setState({ data: null, loading: false, error: error.message });
    }
  };

  useEffect(() => {
    if (autoFetch) fetch();
  }, [url]);

  return { ...state, refetch: fetch };
};