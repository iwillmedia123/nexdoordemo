import React from 'react';
import { ModalDialog as BaseModalDialog } from '../dialog/ModalDialog';
import { ConfirmationDialog as BaseConfirmationDialog } from '../dialog/ConfirmationDialog';

export interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const ModalDialog: React.FC<ModalDialogProps> = (props) => {
  return <BaseModalDialog {...props} />;
};

export interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning' | 'primary';
  isLoading?: boolean;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = (props) => {
  return <BaseConfirmationDialog {...props} />;
};
