import React from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = () => {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  const isSuccess = toastMessage.type === 'success';
  const isError = toastMessage.type === 'error';

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md animate-bounce-in">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border ${
        isSuccess
          ? 'bg-emerald-900/90 border-emerald-500/50 text-emerald-100'
          : isError
          ? 'bg-rose-900/90 border-rose-500/50 text-rose-100'
          : 'bg-slate-900/90 border-slate-700 text-slate-100'
      } backdrop-blur-md`}>
        {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
        {isError && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
        {!isSuccess && !isError && <Info className="w-5 h-5 text-sky-400 shrink-0" />}

        <p className="text-sm font-medium">{toastMessage.message}</p>
      </div>
    </div>
  );
};

export default Toast;
