"use client";

import { motion } from "framer-motion";
import styles from "./PricingSection.module.css";
import RevealText from "@/components/RevealText/RevealText";

const plans = [
  {
    name: "Plano Start",
    highlight: false,
    features: [
      "Análise inicial",
      "Score Geral",
      "Score ATS",
      "Pontos fortes",
      "Pontos a melhorar",
    ],
    cta: "Começar agora",
    ctaStyle: "ctaOutline" as const,
  },
  {
    name: "Plano Grow",
    highlight: true,
    features: [
      "Tudo do Start",
      "Compatibilidade com vaga",
      "Diagnóstico crítico",
      "Sugestões dinâmicas",
      "Plano de correção",
    ],
    cta: "Quero testar",
    ctaStyle: "ctaPrimary" as const,
  },
  {
    name: "Plano Scale",
    highlight: false,
    features: [
      "Tudo do Grow",
      "Versão melhorada do currículo",
      "Revisão antes do download",
      "Exportação DOCX/PDF",
      "Histórico de versões",
    ],
    cta: "Em breve",
    ctaStyle: "ctaDisabled" as const,
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function PricingSection() {
  return (
    <section id="planos" className={styles.section}>
      <span className={styles.bgText}>PLANOS</span>
      <div className={styles.inner}>
        <RevealText
          elementType="h2"
          className={styles.title}
          text="Escolha o plano ideal para você"
        />

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              className={`${styles.card} ${plan.highlight ? styles.cardHighlight : ""}`}
              variants={cardVariants}
            >
              {plan.highlight && (
                <span className={styles.badge}>Recomendado</span>
              )}
              <h3 className={styles.planName}>{plan.name}</h3>
              <ul className={styles.features}>
                {plan.features.map((f, fi) => (
                  <li key={fi} className={styles.feature}>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`${styles.ctaBtn} ${styles[plan.ctaStyle]}`}
                disabled={plan.ctaStyle === "ctaDisabled"}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
