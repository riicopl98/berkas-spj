import { useApp } from '../../context/AppContext';

export default function Toast() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 items-center">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-5 py-3 rounded-lg shadow-lg text-white text-sm font-medium transition-all ${
            toast.type === 'warning'
              ? 'bg-status-amber'
              : 'bg-brand'
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
