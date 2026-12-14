"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { locales } from "@/context/content";
import { IPhoneMockup } from "./ui/iphone-mockup";

export const tabs = ["home", "busca", "rank", "wide"] as const;
export const tourScreens = [...tabs, "op", "grade"] as const;
type Screen = (typeof tourScreens)[number];

interface AppPhoneProps {
  screen: Screen;
  preview?: boolean;
  children?: ReactNode;
}

export default function AppPhone({ screen, preview, children }: AppPhoneProps) {
  const { language, translations: t } = useLanguage();
  const pages = preview ? tabs : tourScreens;
  const index = tourScreens.indexOf(screen);

  const label = screen === "op" ? t.guide.layout : screen === "grade" ? t.guide.grid : t.screens[screen][0];
  const source = (name: Screen) => `/images/landing/${locales[language].images}-${name}.webp`;

  return (
    <IPhoneMockup>
      {pages.map((name, i) => (
        <Image key={name}
          className="app-page"
          data-position={i === index ? "current" : i < index ? "past" : "next"}
          data-screen={name}
          src={source(name)}
          alt={i === index ? label : ""}
          width={720} height={1607} unoptimized
          loading={i === index ? "eager" : "lazy"}
          fetchPriority={preview && name === "home" ? "high" : "auto"}
          draggable={false}
        />
      ))}
      {index < tabs.length && (
        <Image className="app-chrome" src={source(screen)} alt="" width={720} height={1607} unoptimized />
      )}
      {preview && index > 0 && (
        <span key={screen} className="app-tap" style={{ left: `${10 + 16 * index}%` }} aria-hidden="true" />
      )}
      {children}
    </IPhoneMockup>
  );
}
