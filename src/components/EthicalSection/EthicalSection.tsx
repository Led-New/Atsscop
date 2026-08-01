"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import styles from "./EthicalSection.module.css";
import RevealText from "@/components/RevealText/RevealText";

export default function EthicalSection() {
  // Generate floating particles for background
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      size: 3 + Math.random() * 4,
    }));
  }, []);

  return (
    <section className={styles.section}>
      {/* Floating particles background */}
      <div className={styles.particlesBg}>
        {particles.map((p) => (
          <div
            key={p.id}
            className={styles.particle}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      <div className={styles.inner}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.label}>Transparência Ética</p>
          <RevealText
            elementType="h2"
            className={styles.title}
            text="A IA não inventa seu currículo. Ela melhora o que já existe."
          />
          <RevealText
            elementType="p"
            className={styles.body}
            delay={0.3}
            text="Quando falta experiência, formação, curso ou projeto, o sistema não cria informações falsas. Ele bloqueia a reescrita e mostra um plano para fortalecer seu perfil com ações reais."
          />
          <motion.blockquote
            className={styles.quote}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            &ldquo;Quando falta base, o sistema não cria ficção. Ele mostra o
            próximo passo.&rdquo;
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  );
}
