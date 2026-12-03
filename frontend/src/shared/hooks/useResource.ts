import { useCallback, useEffect, useReducer, useState } from "react";
export function useResource<T>(
  load: (signal: AbortSignal) => Promise<T>,
  keepDataOnRetry = false,
) {
  const [revision, retry] = useReducer((n) => n + 1, 0);
  const [state, setState] = useState<{
    loader?: typeof load;
    data?: T;
    error?: unknown;
    loading: boolean;
  }>({ loading: true });
  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({
      loader: load,
      data: keepDataOnRetry && current.loader === load ? current.data : undefined,
      loading: true,
    }));
    load(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ loader: load, data, loading: false });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState((current) => ({
          loader: load,
          data: keepDataOnRetry && current.loader === load ? current.data : undefined,
          error,
          loading: false,
        }));
      });
    return () => controller.abort();
  }, [load, revision, keepDataOnRetry]);
  const retryLoad = useCallback(() => retry(), []);
  if (keepDataOnRetry && state.loader !== load) {
    return { loading: true, data: undefined, error: undefined, retry: retryLoad };
  }
  return { loading: state.loading, data: state.data, error: state.error, retry: retryLoad };
}
