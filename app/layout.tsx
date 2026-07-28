import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alexis Alejandro Zapata - Portafolio",
  description: "Portafolio de Alexis Alejandro Zapata, desarrollador frontend junior e ingeniero en sistemas computacionales. Especializado en interfaces interactivas, soluciones web modernas y su integración con backend. Motivado por el aprendizaje continuo y el desarrollo de software de calidad.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col relative selection:bg-blue-500 selection:text-white overflow-x-hidden transition-colors duration-300"
      >
        {/* Fondo con degradado sutil: blanco/crema elegante para modo claro y radial oscuro para modo noche */}
        <div className="fixed top-0 z-[-2] min-h-screen w-full bg-[#fcfcfc] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(240,235,210,0.6),rgba(252,252,252,0))] dark:bg-[#121212] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] pointer-events-none transition-colors duration-300" />

        <Providers>{children}</Providers>
      </body>
    </html>
  );
}