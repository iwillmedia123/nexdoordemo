import { useState, useCallback } from 'react';

export function useWidgetRefresh(onRefresh?: () => Promise<void>) {
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>(new Date().toLocaleTimeString());

  const triggerRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      if (onRefresh) {
        await onRefresh();
      }
      setLastRefreshedAt(new Date().toLocaleTimeString());
    } finally {
      setIsRefreshing(false);
    }
  }, [onRefresh]);

  return {
    isRefreshing,
    lastRefreshedAt,
    triggerRefresh,
  };
}
