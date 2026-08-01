"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./ResumeScanner.module.css";

export default function ResumeScanner() {
  return (
    <div className={styles.container}>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ position: "relative", width: "100%", maxWidth: "400px", display: "flex", justifyContent: "center" }}
      >
        <Image
          src="/download.jpg"
          alt="Resume Scanner"
          width={400}
          height={500}
          style={{ width: "100%", height: "auto", borderRadius: "12px", boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          priority
        />
      </motion.div>
    </div>
  );
}
