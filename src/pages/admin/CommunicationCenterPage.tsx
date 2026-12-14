import React from 'react';
import { CommunicationCenterPage as CommunicationCenterModule } from '../communication/CommunicationCenterPage';

export const CommunicationCenterPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <CommunicationCenterModule />
    </div>
  );
};
