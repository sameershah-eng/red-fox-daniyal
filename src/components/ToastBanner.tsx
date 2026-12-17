import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastBanner: React.FC = () => {
  const { toast, dismissToast, openCart } = useStore();

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-40 pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 rounded-lg bg-[#0B0A0A] text-[#FAF9F7] px-4 py-3 shadow-xl border border-white/10"
          >
            <div className="w-7 h-7 rounded-full bg-[#901C20] flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold truncate">{toast.title}</p>
              {toast.subtitle && (
                <p className="text-[11px] text-[#FAF9F7]/70 truncate mt-0.5">{toast.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                openCart();
              }}
              className="text-xs font-medium text-[#E88C8F] hover:text-white whitespace-nowrap px-2 py-1 cursor-pointer"
            >
              Bag
            </button>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="p-1 text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
