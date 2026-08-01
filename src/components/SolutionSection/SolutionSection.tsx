"use client";

import { motion } from "framer-motion";
import styles from "./SolutionSection.module.css";
import RevealText from "@/components/RevealText/RevealText";

import { 
  BarChart, 
  Bot, 
  Target, 
  Search, 
  Lightbulb, 
  ClipboardList, 
  ShieldCheck, 
  FileText 
} from "lucide-react";

const features = [
  { icon: BarChart, title: "Score Geral", desc: "Nota global do seu currículo baseada em critérios técnicos e de mercado." },
  { icon: Bot, title: "Score ATS", desc: "Compatibilidade do currículo com sistemas automatizados de triagem." },
  { icon: Target, title: "Compatibilidade com Vaga", desc: "Análise cruzada entre seu currículo e a descrição da vaga desejada." },
  { icon: Search, title: "Diagnóstico Crítico", desc: "Identificação detalhada dos pontos fracos que prejudicam sua candidatura." },
  { icon: Lightbulb, title: "Sugestões Dinâmicas", desc: "Recomendações práticas e contextualizadas para melhorar cada seção." },
  { icon: ClipboardList, title: "Plano de Correção", desc: "Roteiro passo a passo para evoluir seu perfil profissional." },
  { icon: ShieldCheck, title: "Validador de Reescrita Ética", desc: "Garante que nenhuma informação falsa seja adicionada ao currículo." },
  { icon: FileText, title: "Versão Melhorada", desc: "Quando há base suficiente, gera uma versão aprimorada do currículo." },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function SolutionSection() {
  return (
    <section id="solucao" className={styles.section}>
      <div className={styles.inner}>
        <motion.p
          className={styles.label}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Solução
        </motion.p>
        <RevealText
          elementType="h2"
          className={styles.title}
          text="Uma análise crítica, técnica e orientada à ação."
        />

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                className={styles.card}
                variants={cardVariants}
              >
                <div className={styles.cardIcon}>
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className={styles.cardTitle}>{f.title}</h3>
                <RevealText elementType="p" className={styles.cardDesc} text={f.desc} delay={0.2} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
