import React, { createContext, useContext, useState } from 'react';

export interface SimpleQueryConfig {
  staleTime: number;
  gcTime: number;
  retry: number;
}

export interface TanStackQueryContextType {
  config: SimpleQueryConfig;
  invalidateQueries: (key?: string) => void;
}

const TanStackQueryContext = createContext<TanStackQueryContextType | undefined>(undefined);

export const TanStackQueryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config] = useState<SimpleQueryConfig>({
    staleTime: 300000, // 5 minutes for metadata
    gcTime: 600000, // 10 minutes garbage collection
    retry: 3,
  });

  const invalidateQueries = (key?: string) => {
    // Invalidate query cache notification placeholder
    if (key) {
      console.log(`Query cache invalidated for key: ${key}`);
    }
  };

  return (
    <TanStackQueryContext.Provider value={{ config, invalidateQueries }}>
      {children}
    </TanStackQueryContext.Provider>
  );
};

export const useQueryConfig = (): TanStackQueryContextType => {
  const context = useContext(TanStackQueryContext);
  if (!context) {
    throw new Error('useQueryConfig must be used within a TanStackQueryProvider');
  }
  return context;
};
