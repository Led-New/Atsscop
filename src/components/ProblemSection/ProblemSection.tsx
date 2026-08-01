"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { List, UserCheck, Briefcase, Cpu, TrendingDown, FileText } from "lucide-react";
import styles from "./ProblemSection.module.css";
import RevealText from "@/components/RevealText/RevealText";

const problems = [
  {
    icon: <List size={26} strokeWidth={1.5} />,
    title: "Resumo Profissional Ausente",
    desc: "Sem um resumo claro, o recrutador não entende seu perfil nos primeiros segundos de leitura.",
  },
  {
    icon: <UserCheck size={26} strokeWidth={1.5} />,
    title: "Experiências Mal Descritas",
    desc: "Descrições vagas sem resultados mensuráveis reduzem drasticamente o impacto das suas conquistas.",
  },
  {
    icon: <Briefcase size={26} strokeWidth={1.5} />,
    title: "Habilidades Sem Comprovação Prática",
    desc: "Listar skills sem contexto de aplicação real faz o recrutador duvidar da sua experiência.",
  },
  {
    icon: <Cpu size={26} strokeWidth={1.5} />,
    title: "Falta de Palavras-chave ATS",
    desc: "Sem as palavras certas, o sistema automatizado descarta seu currículo antes de qualquer humano ler.",
  },
  {
    icon: <TrendingDown size={26} strokeWidth={1.5} />,
    title: "Formação ou Cursos Mal Organizados",
    desc: "Certificações e formação sem hierarquia clara confundem e enfraquecem seu perfil acadêmico.",
  },
  {
    icon: <FileText size={26} strokeWidth={1.5} />,
    title: "Currículo Genérico",
    desc: "Enviar o mesmo currículo para todas as vagas sem adaptar ao contexto reduz suas chances drasticamente.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const ProblemCard = ({ p, active }: { p: typeof problems[0]; active?: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isDark = isHovered || active;

  return (
    <motion.div
      className={`${styles.card} ${active ? styles.cardActive : ""}`}
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.cardIcon}>{p.icon}</div>
      <h3 className={styles.cardTitle}>{p.title}</h3>
      <div className={styles.cardDescContainer}>
        <p className={isDark ? styles.cardDescLight : styles.cardDescDark}>
          {p.desc}
        </p>
      </div>
    </motion.div>
  );
};

export default function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const bgY = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  return (
    <section id="problema" className={styles.section} ref={sectionRef}>
      <motion.span className={styles.bgText} style={{ y: bgY }}>
        PROBLEMAS
      </motion.span>
      <div className={styles.inner}>
        <RevealText
          elementType="h2"
          className={styles.title}
          text="O problema não é só ter experiência. É saber mostrar isso no currículo."
        />

        <motion.div
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {problems.map((p, i) => (
            <ProblemCard key={i} p={p} active={i === 0} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
