"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import styles from "./RevealText.module.css";

interface RevealTextProps {
  text: string;
  elementType?: keyof React.JSX.IntrinsicElements;
  className?: string;
  delay?: number;
}

export default function RevealText({ text, elementType = "p", className = "", delay = 0 }: RevealTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const MotionTag = motion[elementType as keyof typeof motion] as any;

  // Variantes para as palavras
  const container: Variants = {
    hidden: {},
    visible: (i = 1) => ({
      transition: { staggerChildren: 0.05, delayChildren: delay * i },
    }),
  };

  const child: Variants = {
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 18,
        stiffness: 120,
      },
    },
    hidden: {
      y: "110%",
      opacity: 0,
    },
  };

  const words = text.split(" ");

  return (
    <MotionTag
      ref={ref}
      className={className}
      variants={container}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className={styles.revealContainer}>
          <motion.span variants={child} className={styles.revealWord}>
            {word}
          </motion.span>
          {wIdx < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </MotionTag>
  );
}
