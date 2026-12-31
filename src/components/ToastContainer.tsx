import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-16 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] sm:w-auto"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`animate-fade-rise flex items-center gap-2.5 px-4 py-3 rounded-lg border text-sm shadow-lg ${
            toast.tone === 'error'
              ? 'bg-[#FEF2F2] dark:bg-[#2A1414] border-[#FECACA] dark:border-[#7F1D1D] text-[#991B1B] dark:text-[#FCA5A5]'
              : 'bg-[#101216] dark:bg-[#F3F4F6] border-[#1F242D] dark:border-[#E5E7EB] text-white dark:text-[#0B0D10]'
          }`}
        >
          {toast.tone === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 text-[#22C55E] dark:text-[#15803D]" />}
          {toast.tone === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
          <span className="flex-1 font-medium">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="opacity-70 hover:opacity-100 transition-opacity shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
