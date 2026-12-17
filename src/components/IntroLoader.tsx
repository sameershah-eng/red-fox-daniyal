import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';

const SESSION_KEY = 'redfox_intro_seen_v1';

export const IntroLoader: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    const duration = shouldReduceMotion ? 400 : 1850;
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [visible, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="rf-intro-curtain"
          initial={{ y: 0, opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0A0A] text-[#FAF9F7] px-6 select-none"
          aria-label="Loading RedFox"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: [0.25, 0.6, 0.35], scale: [0.95, 1.05, 1] }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="absolute -inset-8 rounded-full blur-2xl bg-[#901C20]/30 pointer-events-none"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 p-4"
            >
              <Logo variant="full" tone="light" className="!h-12 md:!h-14" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.72 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="mt-4 text-xs tracking-[0.26em] uppercase text-[#FAF9F7]/75"
            >
              Engineers &amp; Contractors · Karachi
            </motion.p>

            <div className="mt-7 h-[2px] w-48 overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-gradient-to-r from-[#901C20] via-[#C93B3F] to-[#FAF9F7]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
