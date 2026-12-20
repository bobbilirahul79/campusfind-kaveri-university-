import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = usePortal();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex max-w-sm flex-col gap-2.5">
      {toasts.map((toast) => {
        const isError = toast.variant === 'error';
        const isInfo = toast.variant === 'info';
        return (
          <div
            key={toast.id}
            className={`animate-fade-in-up flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-md ${
              isError
                ? 'border-rose-200 bg-rose-50/95 text-rose-900'
                : isInfo
                ? 'border-blue-200 bg-blue-50/95 text-blue-900'
                : 'border-emerald-200 bg-emerald-50/95 text-emerald-900'
            }`}
          >
            {isError ? (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            ) : isInfo ? (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            )}
            <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-md p-0.5 opacity-60 transition hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
