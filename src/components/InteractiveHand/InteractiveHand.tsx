"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./InteractiveHand.module.css";

const fingers = [
  {
    id: "thumb",
    name: "Formatação Complexa",
    desc: "Sistemas ATS não conseguem ler layouts com colunas, gráficos e fontes exóticas.",
    path: "M45 170 Q10 140 15 90",
    tooltipPos: { top: "45%", left: "-60%" },
  },
  {
    id: "index",
    name: "Falta de Palavras-Chave",
    desc: "Os robôs descartam seu currículo se não encontrarem os termos exatos da descrição da vaga.",
    path: "M75 130 C72 80 65 50 65 30",
    tooltipPos: { top: "15%", left: "-50%" },
  },
  {
    id: "middle",
    name: "Experiências Mal Descritas",
    desc: "Descrições vagas sem resultados mensuráveis reduzem drasticamente o impacto das suas conquistas.",
    path: "M115 125 L115 10",
    tooltipPos: { top: "-5%", left: "50%", transform: "translateX(-50%)" },
  },
  {
    id: "ring",
    name: "Foco em Tarefas",
    desc: "Dizer apenas o que você fazia não mostra o valor financeiro ou estratégico que você entregou.",
    path: "M155 130 C158 80 165 50 165 40",
    tooltipPos: { top: "20%", left: "110%" },
  },
  {
    id: "pinky",
    name: "Erros Básicos",
    desc: "Erros de gramática e digitação destroem sua credibilidade antes mesmo do recrutador humano ler.",
    path: "M185 150 Q195 120 200 70",
    tooltipPos: { top: "50%", left: "110%" },
  },
];

export default function InteractiveHand() {
  const [activeFinger, setActiveFinger] = useState<string | null>(null);

  return (
    <div className={styles.container}>
      <div className={styles.handWrapper}>
        <svg
          viewBox="0 0 240 320"
          className={styles.svgHand}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* SVG Glow Filter */}
          <defs>
            <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            
            {/* CRT Wave Pattern */}
            <pattern id="crtLines" width="4" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="1" fill="currentColor" fillOpacity="0.4" />
            </pattern>
          </defs>

          {/* PALM base - styled with grid lines to look like scanning tech */}
          <motion.path
            d="M45 170 Q70 140 115 135 Q160 135 185 150 L210 260 Q115 320 30 260 Z"
            className={styles.palm}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: activeFinger ? 0.2 : 0.6 }}
            transition={{ duration: 0.5 }}
            fill="url(#crtLines)"
            stroke="var(--green-soft)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* FINGERS */}
          {fingers.map((finger) => {
            const isActive = activeFinger === finger.id;
            const isAnyActive = activeFinger !== null;
            
            return (
              <motion.g
                key={finger.id}
                className={styles.fingerGroup}
                onClick={() => setActiveFinger(isActive ? null : finger.id)}
                onHoverStart={() => !isAnyActive && setActiveFinger(finger.id)}
                onHoverEnd={() => !isAnyActive && setActiveFinger(null)}
                animate={{
                  y: isActive ? -15 : 0,
                  scale: isActive ? 1.05 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ cursor: "pointer" }}
              >
                {/* We draw 3 parallel lines per finger to give the CRT/particle vibe */}
                {[...Array(3)].map((_, i) => (
                  <motion.path
                    key={`${finger.id}-line-${i}`}
                    d={finger.path}
                    fill="transparent"
                    stroke={isActive ? "var(--green-primary)" : "var(--green-soft)"}
                    strokeWidth={isActive ? 6 - i : 4 - i}
                    strokeLinecap="round"
                    strokeDasharray={i === 1 ? "4 4" : "none"}
                    filter="url(#neonGlow)"
                    className={isActive ? styles.activeLine : styles.idleLine}
                    style={{
                      transform: `translateX(${(i - 1) * 6}px)`,
                      opacity: isActive ? 1 - i * 0.2 : 0.6 - i * 0.2,
                    }}
                  />
                ))}
                
                {/* Invisible hit area for easier clicking */}
                <path
                  d={finger.path}
                  fill="transparent"
                  stroke="transparent"
                  strokeWidth="30"
                  strokeLinecap="round"
                />
              </motion.g>
            );
          })}
        </svg>

        {/* TOOLTIPS */}
        <AnimatePresence>
          {activeFinger && (
            <motion.div
              key="tooltip"
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={styles.tooltipCard}
              style={
                fingers.find((f) => f.id === activeFinger)?.tooltipPos as any
              }
            >
              <div className={styles.tooltipHeader}>
                <span className={styles.tooltipDot}></span>
                <h3>{fingers.find((f) => f.id === activeFinger)?.name}</h3>
              </div>
              <p>{fingers.find((f) => f.id === activeFinger)?.desc}</p>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Instruction badge */}
        <AnimatePresence>
          {!activeFinger && (
            <motion.div
              className={styles.instructionBadge}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              👆 Clique nos dedos para escanear
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
