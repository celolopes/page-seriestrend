"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { locales, type Copy } from "@/context/content";
import { IPhoneMockup } from "./ui/iphone-mockup";

export type Screen = keyof Copy["screens"];
const screens: Screen[] = ["home", "rank", "recommendations", "wide", "busca", "badges"];

export default function Screenshots({ screen }: { screen: Screen }) {
  const { language, translations: t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = screens[index ?? 0];
  const [title, description] = t.screens[current];

  function src(name: Screen) {
    const localized = name !== "badges" && name !== "recommendations";
    const prefix = localized ? locales[language].images + "-" : "";
    return `/images/landing/${prefix}${name}.webp`;
  }

  function move(step: number) {
    setIndex(i => ((i ?? 0) + step + screens.length) % screens.length);
  }

  return (
    <>
      <button type="button" className="enlarge" aria-haspopup="dialog"
        aria-label={`${t.zoom} · ${t.screens[screen][0]}`}
        onClick={() => {
          setIndex(screens.indexOf(screen));
          dialog.current?.showModal();
        }}>
        <IPhoneMockup>
          <Image src={src(screen)} alt={t.screens[screen][0]} width={720} height={1607} unoptimized />
        </IPhoneMockup>
        <span className="zoom"><Maximize2 size={20} aria-hidden="true" /></span>
      </button>
      <dialog ref={dialog} aria-label={t.gallery} className="viewer"
        onClose={() => setIndex(null)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}>
        <button type="button" className="close" aria-label={t.close} onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        <button type="button" aria-label={t.previous} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        {index !== null && (
          <figure aria-live="polite">
            <Image src={src(current)} alt={description} width={720} height={1607} unoptimized />
            <figcaption>{title} · {index + 1} / {screens.length}</figcaption>
          </figure>
        )}
        <button type="button" aria-label={t.next} onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
