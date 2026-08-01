"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./UploadModal.module.css";
import { UploadCloud, FileText, CheckCircle, Plus } from "lucide-react";

export default function UploadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanText, setScanText] = useState("Iniciando análise...");
  const [scanComplete, setScanComplete] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-upload-modal", handleOpen);
    return () => window.removeEventListener("open-upload-modal", handleOpen);
  }, []);

  const closeModal = () => {
    if (isScanning && !scanComplete) return; // Prevent closing while scanning
    setIsOpen(false);
    setTimeout(() => {
      setFile(null);
      setIsScanning(false);
      setScanProgress(0);
      setScanComplete(false);
    }, 300);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    setFile(selectedFile);
    setIsScanning(true);
    simulateScan();
  };

  const simulateScan = () => {
    let progress = 0;
    const texts = [
      "Extraindo dados...",
      "Analisando palavras-chave...",
      "Comparando com IA ATS...",
      "Avaliando formatação...",
      "Gerando relatório..."
    ];
    
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setScanComplete(true);
        setScanText("Análise Concluída!");
      } else {
        const textIndex = Math.floor((progress / 100) * texts.length);
        setScanText(texts[Math.min(textIndex, texts.length - 1)]);
      }
      setScanProgress(progress);
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div
            className={styles.modal}
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.closeBtn} onClick={closeModal}>×</button>

            {!isScanning && !scanComplete && (
              <div className={styles.uploadState}>
                <h2 className={styles.title}>Analisador ATS</h2>
                <p className={styles.subtitle}>Faça upload do seu currículo em PDF para uma análise detalhada.</p>
                
                <div
                  className={`${styles.dropzone} ${isDragging ? styles.dragging : ""}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  <UploadCloud size={64} className={styles.icon} />
                  <h3>Arraste seu PDF aqui</h3>
                  <p>ou clique para selecionar o arquivo</p>
                  <input type="file" accept=".pdf" onChange={handleFileChange} />
                </div>

                <div className={styles.createCVBox}>
                  <p>Não tem currículo? Crie um aqui!</p>
                  <button className={styles.createBtn} onClick={() => alert("Redirecionar para o construtor de currículos...")}>
                    <Plus size={20} />
                    Criar Currículo
                  </button>
                </div>
              </div>
            )}

            {isScanning && !scanComplete && (
              <div className={styles.scanState}>
                <div className={styles.documentContainer}>
                  <FileText size={64} className={styles.scanIcon} />
                  <div className={styles.scanLine} />
                </div>
                
                <h2 className={styles.scanTitle}>Analisando seu currículo</h2>
                <p className={styles.scanSubtitle}>{file?.name}</p>
                
                <div className={styles.progressContainer}>
                  <div className={styles.progressBar} style={{ width: `${scanProgress}%` }} />
                </div>
                <p className={styles.scanText}>{scanText} ({Math.round(scanProgress)}%)</p>
              </div>
            )}

            {scanComplete && (
              <div className={styles.successState}>
                <CheckCircle size={80} className={styles.successIcon} />
                <h2 className={styles.successTitle}>Relatório Pronto!</h2>
                <p className={styles.successSubtitle}>Seu currículo foi analisado com sucesso e pontuado pela nossa IA.</p>
                <button className={styles.viewReportBtn} onClick={closeModal}>
                  Ver Relatório Completo
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
