import React from 'react';
import { AppButton } from '../components/primitives/AppButton';

export const GlobalErrorPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 text-center">
      <div className="text-5xl mb-3">⚠️</div>
      <h1 className="text-xl font-bold text-white mb-2">Unexpected Route Exception</h1>
      <p className="text-xs text-zinc-400 max-w-sm mb-6">
        An error occurred while loading this route module. Production safety controls trapped the exception.
      </p>
      <AppButton variant="primary" onClick={() => window.location.reload()}>
        Reload Route
      </AppButton>
    </div>
  );
};
