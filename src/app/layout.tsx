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
  metadataBase: new URL("https://amal.devhostspace.in"),
  title: "Amal S Pillai — Junior Cloud Engineer",
  description:
    "Junior Cloud Engineer focused on reliable CI/CD pipelines, containerized infrastructure, WAF/edge security, and observable cloud operations.",
  openGraph: {
    title: "Amal S Pillai — Junior Cloud Engineer",
    description:
      "Production case studies in SonarQube rollouts, Docker/Redis networking triage, Cloudflare WAF tuning, and CI/CD automation.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amal S Pillai — Junior Cloud Engineer",
    description:
      "Production case studies in SonarQube rollouts, Docker/Redis networking triage, Cloudflare WAF tuning, and CI/CD automation.",
  },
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
