import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amal S Pillai — Cloud / DevOps Engineer",
  description:
    "Cloud & DevOps Engineer focused on reliable CI/CD delivery pipelines, containerized infrastructure, and observable cloud operations.",
};

export const viewport: Viewport = {
  themeColor: "#050507",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} ${instrument.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--bg-canvas)] font-mono text-[var(--text-primary)] antialiased"
      >
        {children}
      </body>
    </html>
  );
}
