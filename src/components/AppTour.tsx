"use client";

import { useRef, useState } from "react";
import { Check, CirclePlay, Hand, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import AppPhone, { tourScreens } from "./AppPhone";

// Positions are relative to the captured screen, excluding the device frame.
const hotspots = {
  home: { left: "26%", top: "91.6%" },
  busca: { left: "42%", top: "91.6%" },
  rank: { left: "58%", top: "91.6%" },
  wide: { left: "91%", top: "44.2%" },
  op: { left: "50%", top: "88%", width: "90%" },
};

export default function AppTour() {
  const { translations: t } = useLanguage();
  const { guide } = t;
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<number | null>(null);
  const index = step ?? 0;
  const screen = tourScreens[index];
  const title = screen === "grade" ? guide.done : screen === "op" ? guide.layout : t.screens[screen][0];
  const action = screen === "grade" ? guide.restart : guide.actions[screen];

  function advance() {
    setStep(screen === "grade" ? 0 : index + 1);
  }

  return (
    <>
      <button type="button" className="tour" aria-haspopup="dialog" aria-controls="app-tour" onClick={() => {
        setStep(0);
        dialog.current?.showModal();
      }}>
        <CirclePlay size={21} aria-hidden="true" />{t.tour}
      </button>
      <dialog id="app-tour" className="app-tour" ref={dialog} aria-label={guide.name}
        onClose={() => setStep(null)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <button type="button" className="tour-close" aria-label={t.close} onClick={() => dialog.current?.close()}>
          <X aria-hidden="true" />
        </button>
        {step !== null && (
          <div className="tour-stage">
            <div className="tour-phone">
              <AppPhone screen={screen}>
                {screen !== "grade" && (
                  <button className="hotspot" type="button" style={hotspots[screen]}
                    aria-label={action} onClick={advance}>
                    <span key={screen} aria-hidden="true" />
                  </button>
                )}
              </AppPhone>
            </div>
            <div className="tour-guide">
              <div className="tour-status">
                <span>{guide.name}</span>
                <span>{index + 1} / {tourScreens.length}</span>
              </div>
              <div className="tour-steps" aria-hidden="true">
                {tourScreens.map((name, i) => <span key={name} data-filled={i <= index} />)}
              </div>
              <div aria-live="polite" aria-atomic="true">
                <h2>{title}</h2>
                <p>{guide.notes[screen]}</p>
                <span className="sr-only">{action}</span>
              </div>
              <div className="tour-actions">
                {screen === "grade" && (
                  <a href="#download" className="get-app" onClick={() => dialog.current?.close()}>
                    <Check size={18} aria-hidden="true" />{t.download}
                  </a>
                )}
                <button className="tour-action" type="button" onClick={advance}>
                  {screen === "grade" ? <RotateCcw size={18} aria-hidden="true" /> : <Hand size={19} aria-hidden="true" />}
                  {action}
                </button>
                {index > 0 && screen !== "grade" && (
                  <button type="button" className="tour-back" onClick={() => setStep(index - 1)}>
                    {guide.back}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
