import React from 'react';

export type DrawerMode = 'view' | 'create' | 'edit' | 'readonly';

export interface DrawerTab {
  id: string;
  label: string;
  badge?: string | number;
}

export interface DrawerPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  mode?: DrawerMode;
  tabs?: DrawerTab[];
  activeTabId?: string;
  onTabChange?: (tabId: string) => void;
  children: React.ReactNode;
  footerActions?: React.ReactNode;
}
