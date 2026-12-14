"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { locales } from "@/context/content";
import { Brand } from "./Header";

export default function Footer() {
  const { translations: t, language } = useLanguage();
  const root = language === "pt-BR" ? "" : locales[language].path;
  return (
    <footer className="wrap footer-row">
      <Brand />
      <span>© {new Date().getFullYear()} SeriesTrend</span>
      <Link href={root + "/terms"}>{t.terms}</Link>
      <Link href={root + "/privacy-policy"}>{t.privacy}</Link>
      <Link href={root ? root + "/contact" : "/contato"}>{t.contact}</Link>
    </footer>
  );
}
