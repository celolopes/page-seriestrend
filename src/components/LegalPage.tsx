import type { ReactElement, ReactNode } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowUp, CalendarDays, FileText, ShieldCheck } from "lucide-react";
import { content, locales, type Language } from "@/context/content";
import PageHeader from "./PageHeader";
import LegalContents from "./LegalContents";
import "./legal.css";

const inter = Inter({ subsets: ["latin"] });
const revisions = { terms: "2026-04-08", privacy: "2026-11-18" };
const labels = {
  "pt-BR": {
    terms: "Termos de Uso", privacy: "Política de Privacidade", updated: "Última atualização",
    documents: "Documentos legais", contents: "Nesta página", top: "Voltar ao topo",
  },
  en: {
    terms: "Terms of Use", privacy: "Privacy Policy", updated: "Last updated",
    documents: "Legal documents", contents: "On this page", top: "Back to top",
  },
  es: {
    terms: "Términos de Uso", privacy: "Política de Privacidad", updated: "Última actualización",
    documents: "Documentos legales", contents: "En esta página", top: "Volver arriba",
  },
  zh: {
    terms: "使用條款", privacy: "隱私政策", updated: "最後更新",
    documents: "法律文件", contents: "本頁目錄", top: "回到頂端",
  },
};

type SectionProps = { id: string; title: string; children: ReactNode };
type PageProps = {
  language: Language;
  kind: keyof typeof revisions;
  children: ReactElement<SectionProps>[];
};

export function LegalSection({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} tabIndex={-1}>{title}</h2>
      {children}
    </section>
  );
}

export default function LegalPage({ language, kind, children }: PageProps) {
  const t = labels[language];
  const links = content[language];
  const root = language === "pt-BR" ? "" : locales[language].path;
  const date = revisions[kind];
  const formattedDate = new Date(date).toLocaleDateString(locales[language].locale.replace("_", "-"), {
    year: "numeric", day: language === "en" && kind === "terms" ? "numeric" : "2-digit",
    month: language === "en" && kind === "terms" ? "long" : "2-digit", timeZone: "UTC",
  });
  const sections = children.map(({ props: { id, title } }) => ({ id, title }));

  return (
    <main className={`legal ${inter.className}`} lang={language === "zh" ? "zh-Hant" : language} id="top">
      <div className="legal-hero">
        <PageHeader language={language} />
        <div className="legal-heading">
          <h1 id="document-title">{t[kind]}{language !== "zh" && <span>.</span>}</h1>
          <p>
            <CalendarDays size={17} aria-hidden="true" />
            {t.updated} <time dateTime={date}>{formattedDate}</time>
          </p>
        </div>
        <nav className="legal-documents" aria-label={t.documents}>
          <Link href={root + "/terms"} aria-current={kind === "terms" ? "page" : undefined}>
            <FileText aria-hidden="true" />{links.terms}
          </Link>
          <Link href={root + "/privacy-policy"} aria-current={kind === "privacy" ? "page" : undefined}>
            <ShieldCheck aria-hidden="true" />{links.privacy}
          </Link>
        </nav>
      </div>
      <div className="legal-layout">
        <LegalContents sections={sections} label={t.contents} />
        <article aria-labelledby="document-title">{children}</article>
      </div>
      <footer>
        <span>© {new Date().getFullYear()} SeriesTrend</span>
        <a href="#top">{t.top}<ArrowUp size={16} aria-hidden="true" /></a>
      </footer>
    </main>
  );
}
