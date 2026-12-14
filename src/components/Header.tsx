"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Download, Globe2, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { locales } from "@/context/content";

export function Brand() {
  const { language } = useLanguage();
  return (
    <Link className="brand" href={locales[language].path} translate="no">
      <Image src="/images/landing/brand.webp" alt="" width={48} height={48} unoptimized />
      <span>Series<span>Trend</span></span>
    </Link>
  );
}

export default function Header() {
  const { translations: t, language } = useLanguage();
  const [open, setOpen] = useState<"menu" | "language" | null>(null);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const languages = useRef<HTMLButtonElement>(null);
  const links = [
    ["home", t.home],
    ["features", t.features],
    ["social", t.social],
    ["faq", t.help],
  ];

  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      (open === "menu" ? menu : languages).current?.focus();
      setOpen(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="wrap header-row">
        <Brand />
        <button ref={menu} type="button" className="mobile-menu" aria-label={t.menu}
          aria-expanded={open === "menu"} aria-controls="navigation"
          onClick={() => setOpen(open === "menu" ? null : "menu")}>
          {open === "menu" ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="navigation" className={open === "menu" ? "expanded" : ""}>
          {links.map(([id, text]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(null)}>{text}</a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language">
            <button ref={languages} type="button" aria-expanded={open === "language"}
              aria-label={`${t.language} · ${locales[language].name}`}
              onClick={() => setOpen(open === "language" ? null : "language")}>
              <Globe2 size={18} aria-hidden="true" />{locales[language].short}
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            {open === "language" && (
              <div className="languages">
                {Object.entries(locales).map(([code, { path, name }]) => (
                  <Link key={code} href={path} lang={code} aria-current={code === language ? "page" : undefined}
                    onClick={() => setOpen(null)}>{name}</Link>
                ))}
              </div>
            )}
          </div>
          <a className="get-app" href="#download" onClick={() => setOpen(null)}>
            <Download size={18} aria-hidden="true" />{t.download}
          </a>
        </div>
      </div>
    </header>
  );
}
