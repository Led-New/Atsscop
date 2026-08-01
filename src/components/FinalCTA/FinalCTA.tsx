"use client";

import { motion } from "framer-motion";
import styles from "./FinalCTA.module.css";
import RevealText from "@/components/RevealText/RevealText";

export default function FinalCTA() {
  return (
    <section id="cta-final" className={styles.section}>
      <div className={styles.gradientBg} />
      <div className={styles.inner}>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Não envie um currículo{" "}
          <span className={styles.titleAccent}>no escuro.</span>
        </motion.h2>
        <RevealText
          elementType="p"
          className={styles.subtitle}
          delay={0.15}
          text="Descubra se seu currículo está competitivo antes de se candidatar."
        />
        <motion.button
          className={styles.ctaButton}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => window.dispatchEvent(new CustomEvent("open-upload-modal"))}
        >
          Analisar meu currículo
        </motion.button>
        <motion.p
          className={styles.logoSmall}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          ATScope
        </motion.p>
      </div>
    </section>
  );
}
