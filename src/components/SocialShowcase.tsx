"use client";

import { Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Screenshots from "./Screenshots";

export default function SocialShowcase() {
  const { translations: t } = useLanguage();
  return (
    <section id="social" className="community">
      <div className="wrap features" id="comunidad">
        <div className="social-copy" id="community">
          <Users aria-hidden="true" size={34} />
          <h2 id="comunidade">{t.socialTitle}</h2>
          <p>{t.socialText}</p>
          <p>{t.socialMore}</p>
        </div>
        <div className="preview">
          <Screenshots screen="badges" />
        </div>
      </div>
    </section>
  );
}
