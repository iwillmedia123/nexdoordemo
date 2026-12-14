import React, { createContext, useContext, useState } from 'react';

export interface UIInfrastructureContextType {
  activeModalId: string | null;
  activeDrawerId: string | null;
  isLoadingOverlay: boolean;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  openDrawer: (drawerId: string) => void;
  closeDrawer: () => void;
  setLoadingOverlay: (isLoading: boolean) => void;
}

const UIInfrastructureContext = createContext<UIInfrastructureContextType | undefined>(undefined);

export const UIInfrastructureProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [activeDrawerId, setActiveDrawerId] = useState<string | null>(null);
  const [isLoadingOverlay, setIsLoadingOverlay] = useState<boolean>(false);

  const openModal = (modalId: string) => setActiveModalId(modalId);
  const closeModal = () => setActiveModalId(null);

  const openDrawer = (drawerId: string) => setActiveDrawerId(drawerId);
  const closeDrawer = () => setActiveDrawerId(null);

  const setLoadingOverlay = (isLoading: boolean) => setIsLoadingOverlay(isLoading);

  return (
    <UIInfrastructureContext.Provider
      value={{
        activeModalId,
        activeDrawerId,
        isLoadingOverlay,
        openModal,
        closeModal,
        openDrawer,
        closeDrawer,
        setLoadingOverlay,
      }}
    >
      {children}
      {/* Global Loading Overlay */}
      {isLoadingOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent" />
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Processing Operation...</span>
          </div>
        </div>
      )}
    </UIInfrastructureContext.Provider>
  );
};

export const useUIInfrastructure = (): UIInfrastructureContextType => {
  const context = useContext(UIInfrastructureContext);
  if (!context) {
    throw new Error('useUIInfrastructure must be used within a UIInfrastructureProvider');
  }
  return context;
};
