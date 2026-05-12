import React from 'react';

type Variant = 'error' | 'success' | 'info';

const fondo: Record<Variant, string> = {
  error: '#fdecea',
  success: '#e8f5e9',
  info: '#e3f2fd',
};

const texto: Record<Variant, string> = {
  error: '#c0392b',
  success: '#2e7d32',
  info: '#1565c0',
};

export function FormFeedbackBanner({
  variant,
  message,
  onDismiss,
  'data-testid': dataTestId,
}: {
  variant: Variant;
  message: string;
  onDismiss?: () => void;
  'data-testid'?: string;
}) {
  if (!message) return null;
  return (
    <div
      role="alert"
      data-testid={dataTestId}
      style={{
        padding: '10px 12px',
        borderRadius: 6,
        marginBottom: 12,
        backgroundColor: fondo[variant],
        color: texto[variant],
        fontSize: '0.9rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 10,
        textAlign: 'left',
      }}
    >
      <span style={{ flex: 1, whiteSpace: 'pre-wrap' }}>{message}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Cerrar aviso"
          style={{
            flexShrink: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontSize: '1.25rem',
            lineHeight: 1,
            color: 'inherit',
            padding: '0 4px',
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}
