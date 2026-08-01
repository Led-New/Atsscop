"use client";

import { motion } from "framer-motion";
import styles from "./HeroVisual.module.css";

export default function HeroVisual() {
  return (
    <div className={styles.container}>
      {/* Background card (Bad CV) */}
      <motion.div
        className={styles.card}
        style={{ zIndex: 1 }}
        animate={{
          y: [-10, 10, -10],
          rotateZ: [-5, -5, -5],
          rotateY: [15, 15, 15],
          scale: [0.9, 0.9, 0.9],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className={styles.skeletonLine} style={{ height: "40px", marginBottom: "10px" }} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.scoreBadge} style={{ background: "var(--text-secondary)" }}>42</div>
      </motion.div>

      {/* Foreground card (Good CV) */}
      <motion.div
        className={styles.card}
        style={{ zIndex: 2 }}
        animate={{
          y: [10, -10, 10],
          rotateZ: [5, 5, 5],
          rotateY: [-10, -10, -10],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className={styles.skeletonLine} style={{ height: "40px", marginBottom: "10px", background: "var(--green-soft)" }} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} />
        <div className={styles.scoreBadge} style={{ background: "var(--green-primary)", color: "#000" }}>98</div>
      </motion.div>
    </div>
  );
}
