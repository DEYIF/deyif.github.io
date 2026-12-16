import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILE } from '../data/profile';

interface WechatModalProps {
  open: boolean;
  onClose: () => void;
}

export const WechatModal: React.FC<WechatModalProps> = ({ open, onClose }) => {
  const { t } = useApp();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xs rounded-3xl border border-zinc-200 bg-white p-6 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
              {t(PROFILE.wechatName)}
            </h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {t({ zh: '微信扫码添加或关注', en: 'Scan QR code with WeChat' })}
            </p>
            <img
              src={PROFILE.wechatQr}
              alt="WeChat QR"
              className="mx-auto mt-4 h-52 w-52 rounded-2xl border border-zinc-200 object-contain bg-white p-2 dark:border-zinc-700"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
