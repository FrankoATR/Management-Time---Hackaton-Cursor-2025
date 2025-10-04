import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Inter({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = JetBrains_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TurboPlanning",
  description: "Planificación inteligente en una sola vista",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1020] dark:text-[#E5E7EB]">
          <header className="px-6 py-4 border-b border-black/10 dark:border-white/10">
            <div className="text-lg font-semibold">TurboPlanning</div>
          </header>
          <main className="p-6 max-w-6xl mx-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
