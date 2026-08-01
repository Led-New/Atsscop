import type { Metadata } from "next";
import { Orbitron, Oxygen } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";

const orbitron = Orbitron({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const oxygen = Oxygen({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATScope — Análise Inteligente de Currículos | CVMetrics",
  description:
    "O ATScope analisa seu currículo com critérios técnicos, compatibilidade com vaga e recomendações profissionais para mostrar exatamente onde você está perdendo pontos.",
  keywords: ["currículo", "ATS", "análise de currículo", "score ATS", "CVMetrics", "ATScope"],
  openGraph: {
    title: "ATScope — Análise Inteligente de Currículos",
    description:
      "Descubra se seu currículo está competitivo antes de se candidatar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${orbitron.variable} ${oxygen.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
