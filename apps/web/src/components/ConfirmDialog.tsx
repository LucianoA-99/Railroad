import React from 'react';

export function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  danger,
  onConfirm,
  onCancel,
  'data-testid': dataTestId,
}: {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  'data-testid'?: string;
}) {
  if (!isOpen) return null;
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) onCancel();
      }}
      data-testid={dataTestId}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        style={{
          background: '#fff',
          borderRadius: 10,
          padding: '20px 22px',
          maxWidth: 420,
          width: '100%',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        }}
        onClick={e => e.stopPropagation()}
      >
        <h3 id="confirm-dialog-title" style={{ margin: '0 0 10px', fontSize: '1.1rem', color: '#1a1a1a' }}>
          {title}
        </h3>
        <p style={{ margin: '0 0 18px', fontSize: '0.95rem', color: '#444', lineHeight: 1.45 }}>{message}</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <button type="button" onClick={onCancel} style={btnSecondary}>
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            style={{
              ...btnPrimary,
              backgroundColor: danger ? '#c0392b' : '#2c3e50',
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const btnSecondary: React.CSSProperties = {
  padding: '8px 16px',
  borderRadius: 6,
  border: '1px solid #bdc3c7',
  background: '#fff',
  cursor: 'pointer',
};

const btnPrimary: React.CSSProperties = {
  padding: '8px 16px',
  borderRadius: 6,
  border: 'none',
  color: '#fff',
  fontWeight: 'bold',
  cursor: 'pointer',
};
