"use client";

import { motion } from "framer-motion";
import styles from "./IconWaveSection.module.css";
import { 
  FileText, 
  Search, 
  Briefcase, 
  User, 
  CheckCircle, 
  TrendingUp, 
  Award,
  Target,
  Zap,
  Code,
  Layout,
  MessageSquare,
  BarChart,
  ShieldCheck,
  Star,
  Settings,
  Terminal,
  Cpu
} from "lucide-react";

const icons = [
  FileText, 
  CheckCircle, 
  Briefcase, 
  Layout,
  Search, 
  Target, 
  User, 
  TrendingUp, 
  Award, 
  Zap, 
  Code,
  MessageSquare,
  BarChart,
  ShieldCheck,
  Star,
  Settings,
  Terminal,
  Cpu
];

export default function IconWaveSection() {
  return (
    <div className={styles.section} aria-hidden="true">
      <div className={styles.waveContainer}>
        {icons.map((Icon, index) => {
          return (
            <motion.div
              key={index}
              className={styles.iconWrapper}
              initial={{ y: 0 }}
              animate={{ y: [-15, 15, -15] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.2, // Tighter delay for more icons
              }}
            >
              <Icon size={28} strokeWidth={2} />
            </motion.div>
          );
        })}
      </div>
      
      {/* Decorative gradients */}
      <div className={styles.fadeLeft} />
      <div className={styles.fadeRight} />
    </div>
  );
}
