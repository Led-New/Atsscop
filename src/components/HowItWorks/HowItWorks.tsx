"use client";

import { motion } from "framer-motion";
import styles from "./HowItWorks.module.css";

import { 
  UploadCloud, 
  FileText, 
  Cpu, 
  BarChart, 
  Lightbulb, 
  Sparkles 
} from "lucide-react";

const steps = [
  { icon: UploadCloud, title: "Envie seu currículo", desc: "Faça upload do seu currículo em PDF ou cole o texto diretamente na plataforma." },
  { icon: FileText, title: "Cole a descrição da vaga", desc: "Adicione a descrição da vaga desejada para análise de compatibilidade." },
  { icon: Cpu, title: "O sistema analisa os dados", desc: "Nossa IA cruza seus dados com critérios técnicos, ATS e requisitos da vaga." },
  { icon: BarChart, title: "Receba diagnóstico e scores", desc: "Veja seus scores de forma visual com identificação clara de pontos críticos." },
  { icon: Lightbulb, title: "Veja sugestões dinâmicas", desc: "Receba recomendações práticas para melhorar cada seção do seu currículo." },
  { icon: Sparkles, title: "Gere uma versão melhorada", desc: "Quando permitido, o sistema gera uma versão otimizada mantendo a ética." },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const stepVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function HowItWorks() {
  return (
    <section id="como-funciona" className={styles.section}>
      <div className={styles.inner}>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Como Funciona
        </motion.h2>

        <motion.div
          className={styles.timeline}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div key={i} className={styles.step} variants={stepVariants}>
                <div className={styles.stepNumber}>{i + 1}</div>
                <div className={styles.stepIcon}>
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
