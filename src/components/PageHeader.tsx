import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { locales, type Language } from "@/context/content";
import "./page-header.css";

const back = {
  "pt-BR": "Voltar ao início",
  en: "Back to home",
  es: "Volver al inicio",
  zh: "返回首頁",
};

export default function PageHeader({ language }: { language: Language }) {
  const home = locales[language].path;
  return (
    <header className="page-header">
      <Link className="page-brand" href={home} translate="no">
        <Image src="/images/landing/brand.webp" alt="" width={46} height={46} unoptimized />
        <span>Series<span>Trend</span></span>
      </Link>
      <Link className="page-back" href={home}>
        <ArrowLeft size={17} aria-hidden="true" />{back[language]}
      </Link>
    </header>
  );
}
