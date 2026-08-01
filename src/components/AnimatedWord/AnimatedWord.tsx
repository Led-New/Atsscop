"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./AnimatedWord.module.css";

export default function AnimatedWord({ 
  text, 
  delay = 0,
  highlightWord = ""
}: { 
  text: string; 
  delay?: number;
  highlightWord?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const words = text.split(" ");

  return (
    <span ref={ref} className={styles.sentenceWrapper}>
      {words.map((word, i) => {
        const isHighlight = highlightWord && word.toLowerCase().includes(highlightWord.toLowerCase());
        // Stagger each word by 0.15s
        const wordDelay = delay + i * 0.15;

        return (
          <span key={i}>
            <span className={`${styles.wordContainer} ${isHighlight ? styles.highlightColor : ""}`}>
              <span className={styles.invisibleText}>{word}</span>
              
              <svg className={styles.svgText} aria-hidden="true">
                <text 
                  x="50%" 
                  y="50%" 
                  dominantBaseline="central" 
                  textAnchor="middle" 
                  className={`${styles.drawnText} ${isInView ? styles.startAnimation : ""}`}
                  style={{ 
                    animationDelay: `${wordDelay}s, ${wordDelay + 0.8}s` 
                  }}
                >
                  {word}
                </text>
              </svg>
            </span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </span>
  );
}
