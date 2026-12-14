import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  ArrowLeft, ChevronDown, Clock3, Facebook, Instagram, Mail, Tag, Twitter, UserRound,
} from "lucide-react";
import { content, locales, type Language } from "@/context/content";
import { contactContent } from "@/context/contact";
import { contactAddress, contactEnabled, contactLimits } from "@/lib/contact";
import ContactForm, { ContactEmail } from "./ContactForm";
import "./contact.css";

const inter = Inter({ subsets: ["latin"] });

export default function ContactPage({ language }: { language: Language }) {
  const t = contactContent[language];
  const home = locales[language].path;
  const root = home === "/" ? "" : home;

  return (
    <main className={`contact ${inter.className}`} lang={language === "zh" ? "zh-Hant" : language}>
      <div className="contact-landscape" aria-hidden="true" />
      <header>
        <Link className="contact-brand" href={home} translate="no">
          <Image src="/images/landing/brand.webp" alt="" width={46} height={46} unoptimized />
          <span>Series<span>Trend</span></span>
        </Link>
        <Link className="contact-back" href={home}>
          <ArrowLeft size={17} aria-hidden="true" />{t.back}
        </Link>
      </header>

      <div className="contact-layout">
        <div className="contact-intro">
          <h1>{t.title}{language !== "zh" && <span>.</span>}</h1>
          <p>{t.intro}</p>
        </div>

        <ContactForm language={language} enabled={contactEnabled} address={contactAddress}
          heading={t.heading} reply={t.reply}
          message={{ label: t.message, placeholder: t.messageHint, limit: contactLimits.message }}>
          <div className="contact-pair">
            <div>
              <label htmlFor="name">{t.name}</label>
              <div className="contact-control">
                <UserRound aria-hidden="true" />
                <input id="name" name="name" type="text" autoComplete="name"
                  placeholder={t.nameHint} maxLength={contactLimits.name} required />
              </div>
            </div>
            <div>
              <label htmlFor="email">{t.email}</label>
              <div className="contact-control">
                <Mail aria-hidden="true" />
                <input id="email" name="email" type="email" autoComplete="email"
                  placeholder={t.emailHint} maxLength={contactLimits.email} required />
              </div>
            </div>
          </div>
          <div>
            <label htmlFor="subject">{t.subject}</label>
            <div className="contact-control">
              <Tag aria-hidden="true" />
              <select id="subject" name="subject" required defaultValue="">
                <option value="" disabled>{t.subjectHint}</option>
                {Object.entries(t.topics).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" />
            </div>
          </div>
        </ContactForm>

        <div className="contact-info">
          <ContactEmail address={contactAddress} language={language} />
          <details>
            <summary>
              <Clock3 size={19} aria-hidden="true" />
              {t.hours}
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <ul>{t.schedule.map((line) => <li key={line}>{line}</li>)}</ul>
          </details>
        </div>
      </div>

      <footer>
        <span>© {new Date().getFullYear()} SeriesTrend</span>
        <Link href={root + "/privacy-policy"}>{content[language].privacy}</Link>
        <Link href={root + "/terms"}>{content[language].terms}</Link>
        <div className="contact-social">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram aria-hidden="true" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <Twitter aria-hidden="true" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Facebook aria-hidden="true" />
          </a>
        </div>
      </footer>
    </main>
  );
}
