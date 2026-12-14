"use client";

import { useState } from "react";
import { Bookmark, ChartNoAxesCombined, Search, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Screenshots, { type Screen } from "./Screenshots";

const features = [
  ["rank", ChartNoAxesCombined],
  ["recommendations", Sparkles],
  ["wide", Bookmark],
  ["busca", Search],
] as const;

export default function Features() {
  const { translations: t } = useLanguage();
  const [active, setActive] = useState<Screen>("rank");

  return (
    <section className="wrap features" id="features">
      <div className="feature-copy" id="recursos">
        <h2>{t.gallery}</h2>
        {features.map(([name, Icon]) => {
          const [title, description] = t.screens[name];
          return (
            <button key={name} type="button" aria-pressed={active === name}
              aria-controls="screenshots" onClick={() => setActive(name)}>
              <Icon size={24} aria-hidden="true" />
              <span><strong>{title}</strong><span>{description}</span></span>
            </button>
          );
        })}
      </div>
      <div id="screenshots" className="preview">
        <p className="mobile-description" aria-live="polite">{t.screens[active][1]}</p>
        <div id="prints"><Screenshots screen={active} /></div>
      </div>
    </section>
  );
}
