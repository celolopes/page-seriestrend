import { Analytics } from "@vercel/analytics/react";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LanguageProvider } from "@/context/LanguageContext";
import { content, type Language } from "@/context/content";
import Header from "./Header";
import Hero from "./Hero";
import Features from "./Features";
import SocialShowcase from "./SocialShowcase";
import Download from "./Download";
import Footer from "./Footer";
import { Plus } from "lucide-react";
import "./landing.css";

const inter = Inter({ subsets: ["latin"] });

export default function Landing({ language }: { language: Language }) {
  const copy = content[language];
  return (
    <div className={`landing ${inter.className}`} lang={language === "zh" ? "zh-Hant" : language}>
      <SpeedInsights />
      <Analytics />
      <LanguageProvider language={language} translations={copy}>
        <a href="#main" className="skip">{copy.skip}</a>
        <Header />
        <main id="main">
          <Hero />
          <Features />
          <SocialShowcase />
          <section id="faq" className="wrap questions">
            <h2>{copy.questions}</h2>
            <div>
              {copy.faq.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<Plus aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <Download />
        </main>
        <Footer />
      </LanguageProvider>
    </div>
  );
}
