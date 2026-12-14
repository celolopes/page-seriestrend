"use client";

import { useLanguage } from "@/context/LanguageContext";

export function StoreLinks() {
  const { translations: t, language } = useLanguage();
  const country = language === "pt-BR" ? "br/" : "";
  return (
    <div className="stores">
      <a href={`https://apps.apple.com/${country}app/seriestrend/id6746804882`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.05 12.54c.03 3.56 3.12 4.75 3.16 4.76-.03.09-.49 1.69-1.62 3.34-.98 1.43-1.99 2.85-3.59 2.88-1.57.03-2.08-.93-3.88-.93-1.79 0-2.36.9-3.85.96-1.55.06-2.73-1.54-3.72-2.97C1.53 17.66 0 12.34 2.08 8.74c1.03-1.79 2.88-2.91 4.89-2.94 1.53-.03 2.97 1.02 3.89 1.02.94 0 2.68-1.27 4.53-1.08.77.03 2.94.31 4.34 2.36-.11.07-2.71 1.59-2.68 4.44ZM14.1 3.8c.83-1 1.4-2.37 1.25-3.75-1.19.05-2.64.79-3.49 1.78-.76.88-1.44 2.28-1.26 3.63 1.33.11 2.68-.67 3.5-1.66Z" />
        </svg>
        <span><small>{t.apple}</small><span translate="no">App Store</span></span>
      </a>
      <a href="https://play.google.com/store/apps/details?id=com.celolopes.seriestrend">
        <svg aria-hidden="true" viewBox="0 0 28 30">
          <path d="M1 1Q0 1.5 0 3v24q0 1.3 1 2l14-14Z" fill="#40bcff" />
          <path d="M1 1q1-.8 2.8.2L20 10.4 15 15Z" fill="#37d189" />
          <path d="m15 15 5-4.6 6 3.3q2 1.3 0 2.6l-6 3.3Z" fill="#ffc52d" />
          <path d="M1 29q1 .8 2.8-.2L20 19.6 15 15Z" fill="#ff485b" />
        </svg>
        <span><small>{t.google}</small><span translate="no">Google Play</span></span>
      </a>
    </div>
  );
}

export default function Download() {
  const { translations: t } = useLanguage();
  return (
    <section id="download" className="download">
      <h2>{t.start}</h2>
      <StoreLinks />
    </section>
  );
}
