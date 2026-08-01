"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./IntroLoader.module.css";

export default function IntroLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  // Removido o sessionStorage completamente para sempre forçar a animação
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800); // Aumentei um pouco o tempo para garantir que a animação seja vista inteira
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className={styles.loaderOverlay}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* ATScope Logo SVG — abstract scope/target shape */}
            <svg
              className={styles.logoSvg}
              viewBox="0 0 120 120"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="
                  M 30 80 L 60 30 L 90 80
                  M 42 62 L 78 62
                  M 72 80 L 72 50
                  M 72 50 C 72 40, 85 35, 95 45
                  M 95 45 C 100 50, 100 60, 95 65
                "
              />
            </svg>
            <span className={styles.logoName}>ATScope</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </>
  );
}
