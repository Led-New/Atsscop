"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import styles from "./ReportPreview.module.css";

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * value);
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function ReportPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className={styles.inner}>
        <motion.p
          className={styles.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Preview
        </motion.p>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Demonstração Visual do Relatório
        </motion.h2>

        <motion.div
          className={styles.dashboard}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.dashTop}>
            {/* Score Circle */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div className={styles.scoreCircle}>
                <div className={styles.scoreCircleRing} />
                <span className={styles.scoreNumber}>
                  <AnimatedNumber value={42} />
                </span>
                <span className={styles.scoreLabel}>Score Geral</span>
              </div>
              <span className={`${styles.statusBadge} ${styles.statusRed}`}>
                ● Não recomendado
              </span>
            </div>

            {/* Metrics */}
            <div className={styles.metricsCol}>
              <div className={styles.metric}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Score ATS</span>
                  <span className={styles.metricValue}>
                    <AnimatedNumber value={38} suffix="%" />
                  </span>
                </div>
                <div className={styles.metricBar}>
                  <motion.div
                    className={`${styles.metricFill} ${styles.fillOrange}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "38%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 }}
                  />
                </div>
              </div>

              <div className={styles.metric}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Compatibilidade com Vaga</span>
                  <span className={styles.metricValue}>
                    <AnimatedNumber value={25} suffix="%" />
                  </span>
                </div>
                <div className={styles.metricBar}>
                  <motion.div
                    className={`${styles.metricFill} ${styles.fillYellow}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "25%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.5 }}
                  />
                </div>
              </div>

              <div className={styles.metric}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Plano de Evolução</span>
                  <span className={styles.metricValue}>
                    <AnimatedNumber value={67} suffix="%" />
                  </span>
                </div>
                <div className={styles.metricBar}>
                  <motion.div
                    className={`${styles.metricFill} ${styles.fillGreen}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: "67%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.7 }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.dashDivider} />

          <div className={styles.dashBottom}>
            <div className={styles.dashCard}>
              <h4 className={styles.dashCardTitle}>Pontos Críticos</h4>
              <ul className={styles.criticalList}>
                <li className={styles.criticalItem}>Resumo profissional ausente</li>
                <li className={styles.criticalItem}>Experiências sem métricas de impacto</li>
                <li className={styles.criticalItem}>Palavras-chave ATS insuficientes</li>
                <li className={styles.criticalItem}>Habilidades sem contexto prático</li>
              </ul>
            </div>
            <div className={styles.dashCard}>
              <h4 className={styles.dashCardTitle}>Sugestões Dinâmicas</h4>
              <ul className={styles.criticalList}>
                <li className={styles.suggestionItem}>Adicionar resumo com 3-4 linhas de impacto</li>
                <li className={styles.suggestionItem}>Incluir resultados quantificáveis nas experiências</li>
                <li className={styles.suggestionItem}>Mapear keywords da vaga alvo</li>
                <li className={styles.suggestionItem}>Reorganizar formação por relevância</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
