"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./FounderSection.module.css";

import { ReactNode } from "react";

export default function FounderSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  // Text animation: from 0 to 0.8 it scales down
  const textScale = useTransform(scrollYProgress, [0, 0.8], [80, 1]);
  const textY = useTransform(scrollYProgress, [0, 0.8], ["-35vh", "0vh"]);
  
  // Fade in the solid text at the very end (0.8 to 1.0)
  const solidTextOpacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  return (
    <div className={styles.wrapper} ref={scrollRef}>
      <div className={styles.stickyContainer}>
        
        {/* The SVG defining the mask for the hole */}
        <svg width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }}>
          <defs>
            <mask id="founder-text-mask">
              <rect width="100%" height="100%" fill="white" />
              <motion.text
                x="50%"
                y="90%"
                textAnchor="middle"
                fill="black"
                style={{
                  fontFamily: "var(--font-title)",
                  fontSize: "clamp(3rem, 10vw, 8rem)",
                  fontWeight: 900,
                  scale: textScale,
                  y: textY,
                  transformOrigin: "center center", // Framer Motion normalizes this to the element's bounding box
                }}
              >
                FUNDADOR
              </motion.text>
            </mask>
          </defs>
        </svg>

        {/* Layer 1: Founder Content (Masked to show PricingSection behind it) */}
        <div 
          className={styles.founderMaskLayer}
          style={{
            maskImage: "url(#founder-text-mask)",
            WebkitMaskImage: "url(#founder-text-mask)"
          }}
        >
          {/* Black background and founder content */}
          <div className={styles.founderContent}>
            <div className={styles.founderLeft}>
              <p className={styles.founderLabel}>A Mente Por Trás</p>
              <h2 className={styles.founderName}>Olá! Eu sou<br />o Gustavo.</h2>
              <p className={styles.founderStory}>
                Minha jornada começou quando percebi que currículos excelentes eram
                ignorados por sistemas automatizados — e as pessoas nem sabiam o motivo.
              </p>
              <p className={styles.founderStory}>
                Mergulhei fundo nos algoritmos de ATS e decidi criar uma solução que desse{" "}
                <span className={styles.highlight}>clareza real</span> para quem está buscando uma nova oportunidade.
                Hoje, o ATScope já ajudou centenas de profissionais a{" "}
                <span className={styles.highlight}>destravarem suas carreiras</span>.
              </p>
            </div>
            <div className={styles.founderRight} />
          </div>
        </div>

        {/* Layer 2: The Animated "FUNDADOR" Word - SOLID ONLY */}
        <motion.div
          className={styles.giantWordSolid}
          style={{
            x: "-50%",
            scale: textScale,
            y: textY,
            opacity: solidTextOpacity,
          }}
        >
          FUNDADOR
        </motion.div>
      </div>
    </div>
  );
}
