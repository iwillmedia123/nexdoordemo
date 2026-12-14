import React from 'react';
import { AppButton } from '../components/primitives/AppButton';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 text-center">
      <div className="text-6xl font-bold text-zinc-800 font-mono mb-2">404</div>
      <h1 className="text-xl font-bold text-white mb-2">Page Not Found</h1>
      <p className="text-xs text-zinc-400 max-w-sm mb-6">
        The route you are trying to access does not exist or has been relocated within the Admin Portal.
      </p>
      <AppButton variant="primary" onClick={() => (window.location.href = '/admin')}>
        Return to Admin Dashboard
      </AppButton>
    </div>
  );
};
