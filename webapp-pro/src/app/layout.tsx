import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "🍌 Detector de Enfermedades del Banano | Deep Learning",
  description: "Sistema de IA para diagnóstico de enfermedades en plantas de banano usando Redes Neuronales Convolucionales",
  keywords: ["banano", "deep learning", "machine learning", "agricultura", "Ecuador", "IA"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
