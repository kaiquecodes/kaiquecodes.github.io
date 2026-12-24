import type { Metadata, Viewport } from "next";
import { Inter, Lexend } from "next/font/google";
import "./globals.css";
import { brandConfig } from "@/config/brand";

// Texto corrido
const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

// Títulos: letras largas e abertas, desenhadas para facilitar a leitura
const headingFont = Lexend({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${brandConfig.name} | Software sob medida e consultoria em TI`,
  description:
    "Desenvolvemos sistemas sob encomenda, produtos prontos para uso e sites, e damos consultoria em TI para empresas.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f4f9" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1c2e" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${bodyFont.variable} ${headingFont.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
