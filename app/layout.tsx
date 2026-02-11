import React from "react"
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Aurora Odonto Clínica | Odontologia Moderna e Humanizada",
  description:
    "Clínica odontológica completa com equipe especializada. Oferecemos tratamentos de alta qualidade em clareamento, implantes, ortodontia e muito mais. Agende sua consulta!",
  keywords: [
    "dentista",
    "odontologia",
    "clareamento dental",
    "implantes",
    "ortodontia",
    "clínica odontológica",
  ],
  openGraph: {
    title: "Aurora Odonto Clínica | Odontologia Moderna e Humanizada",
    description:
      "Clínica odontológica completa com equipe especializada. Agende sua consulta!",
    type: "website",
    locale: "pt_BR",
  },
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: "#4DB6AC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${plusJakartaSans.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
