import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arshad K — AI Engineer | Agentic AI & GenAI Systems",
  description:
    "AI Engineer building production-grade Agentic AI and GenAI systems. Architect of a multi-agent automation platform processing 4000+ daily incidents with ~40% autonomous resolution.",
  keywords: [
    "Arshad K",
    "AI Engineer",
    "Agentic AI",
    "GenAI",
    "LangChain",
    "LangGraph",
    "RAG",
    "FastAPI",
    "Multi-agent systems",
    "Portfolio",
  ],
  authors: [{ name: "Arshad K" }],
  openGraph: {
    title: "Arshad K — AI Engineer | Agentic AI & GenAI Systems",
    description:
      "Production-grade Agentic AI and GenAI systems. Multi-agent automation, RAG architectures, and enterprise impact.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arshad K — AI Engineer",
    description: "Building intelligent systems that solve real problems at scale.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
