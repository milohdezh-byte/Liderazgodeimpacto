import { useEffect, useState } from 'react';
import { Star, Award } from 'lucide-react';

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const isXP = type === 'xp';
  const bg = isXP ? 'bg-[#2B6CC4]' : 'bg-[#E07B20]';
  const Icon = isXP ? Star : Award;

  return (
    <div className={`toast-enter flex items-center gap-3 ${bg} text-white px-5 py-3 rounded-xl shadow-2xl min-w-[220px] pointer-events-auto`}>
      <Icon size={18} className="shrink-0" />
      <span className="text-sm font-semibold">{message}</span>
    </div>
  );
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  );
}

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'xp') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev.slice(-3), { id, message, type }]);
  };

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  return { toasts, addToast, removeToast };
}
