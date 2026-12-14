import React from 'react';
import { ModalDialog } from './ModalDialog';
import { AppButton } from '../primitives/AppButton';
import type { ConfirmationDialogProps } from './dialog.types';
import { AlertTriangle, Info, Trash2, HelpCircle } from 'lucide-react';

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm Action',
  cancelLabel = 'Cancel',
  variant = 'danger',
  isLoading = false,
}) => {
  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <AppButton variant="secondary" size="sm" onClick={onClose} disabled={isLoading}>
            {cancelLabel}
          </AppButton>
          <AppButton
            variant={variant === 'danger' ? 'danger' : 'primary'}
            size="sm"
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {confirmLabel}
          </AppButton>
        </>
      }
    >
      <div className="flex items-start gap-3 py-1">
        {variant === 'danger' ? (
          <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
        ) : (
          <Info className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
        )}
        <p className="text-xs text-slate-600 leading-relaxed font-medium">{message}</p>
      </div>
    </ModalDialog>
  );
};

export const DeleteDialog: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  itemName?: string;
  isLoading?: boolean;
}> = ({ isOpen, onClose, onDelete, itemName = 'this item', isLoading = false }) => (
  <ModalDialog
    isOpen={isOpen}
    onClose={onClose}
    title="Confirm Deletion"
    size="sm"
    footer={
      <>
        <AppButton variant="secondary" size="sm" onClick={onClose} disabled={isLoading}>
          Cancel
        </AppButton>
        <AppButton variant="danger" size="sm" onClick={onDelete} isLoading={isLoading}>
          Delete Permanently
        </AppButton>
      </>
    }
  >
    <div className="flex items-start gap-3 py-1">
      <Trash2 className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
      <div className="space-y-1">
        <p className="text-xs text-slate-700 font-semibold">
          Are you sure you want to delete <span className="font-bold text-slate-900">{itemName}</span>?
        </p>
        <p className="text-xs text-slate-500">This action cannot be undone and will remove all associated records.</p>
      </div>
    </div>
  </ModalDialog>
);

export const FormDialog: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  title: string;
  children: React.ReactNode;
  submitLabel?: string;
  isLoading?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}> = ({ isOpen, onClose, onSubmit, title, children, submitLabel = 'Save Changes', isLoading = false, size = 'md' }) => (
  <ModalDialog
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    size={size}
    footer={
      <>
        <AppButton variant="secondary" size="sm" onClick={onClose} disabled={isLoading}>
          Cancel
        </AppButton>
        <AppButton variant="primary" size="sm" onClick={onSubmit} isLoading={isLoading}>
          {submitLabel}
        </AppButton>
      </>
    }
  >
    {children}
  </ModalDialog>
);

export const InformationDialog: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
}> = ({ isOpen, onClose, title, message }) => (
  <ModalDialog
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    size="sm"
    footer={
      <AppButton variant="primary" size="sm" onClick={onClose}>
        Dismiss
      </AppButton>
    }
  >
    <div className="flex items-start gap-3 py-1">
      <HelpCircle className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
      <p className="text-xs text-slate-600 leading-relaxed font-medium">{message}</p>
    </div>
  </ModalDialog>
);

export const WarningDialog: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onProceed: () => void;
  title: string;
  message: string;
}> = ({ isOpen, onClose, onProceed, title, message }) => (
  <ModalDialog
    isOpen={isOpen}
    onClose={onClose}
    title={title}
    size="sm"
    footer={
      <>
        <AppButton variant="secondary" size="sm" onClick={onClose}>
          Cancel
        </AppButton>
        <AppButton variant="primary" size="sm" onClick={onProceed}>
          Proceed
        </AppButton>
      </>
    }
  >
    <div className="flex items-start gap-3 py-1">
      <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
      <p className="text-xs text-slate-600 leading-relaxed font-medium">{message}</p>
    </div>
  </ModalDialog>
);
