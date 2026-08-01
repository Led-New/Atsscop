"use client";

import ResumeScanner from "../ResumeScanner/ResumeScanner";
import styles from "./HeroSection.module.css";
import { ArrowRight } from "lucide-react";
import AnimatedWord from "../AnimatedWord/AnimatedWord";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 100,
    },
  },
};

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.container}`}>
        <motion.div 
          className={styles.textContent}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 variants={itemVariants} className="section-title">
            <AnimatedWord text="Seu currículo pode estar sendo" delay={3.2} />{" "}
            <span className={styles.highlight}>
              <AnimatedWord text="descartado" delay={3.2 + 5 * 0.12} highlightWord="descartado" />
            </span>{" "}
            <AnimatedWord text="antes mesmo de ser lido." delay={3.2 + 6 * 0.12} />
          </motion.h1>
          <motion.p variants={itemVariants} className="section-subtitle">
            O ATScope analisa seu currículo com critérios técnicos,
            compatibilidade com vaga e recomendações profissionais para mostrar
            exatamente onde você está perdendo pontos.
          </motion.p>
          <motion.div variants={itemVariants} className={styles.ctaGroup}>
            <button className="btn-primary" onClick={() => window.dispatchEvent(new CustomEvent("open-upload-modal"))}>
              Analisar meu currículo <ArrowRight size={18} />
            </button>
            <button className="btn-outline">Ver como funciona</button>
          </motion.div>
        </motion.div>
        <motion.div 
          className={styles.visualContent}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <ResumeScanner />
        </motion.div>
      </div>
    </section>
  );
}
