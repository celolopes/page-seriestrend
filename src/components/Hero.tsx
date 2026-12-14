"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { StoreLinks } from "./Download";
import AppPhone, { tabs } from "./AppPhone";
import AppTour from "./AppTour";

const providers = [
  ["netflix", "Netflix"], ["prime-video", "Prime Video"], ["disney-plus", "Disney+"],
  ["max", "HBO Max"], ["appletv-plus", "Apple TV+"], ["paramount", "Paramount+"],
];

export default function Hero() {
  const { translations: t } = useLanguage();
  const timeline = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ["start start", "end start"],
  });
  const rotation = useTransform(scrollYProgress, [0, 0.24], [6, 0]);
  const tilt = useTransform(scrollYProgress, [0, 0.24], [-9, 0]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const progress = useTransform(scrollYProgress, [0, 1], [1 / tabs.length, 1]);

  useMotionValueEvent(scrollYProgress, "change", value => {
    setTab(Math.min(Math.floor(value * tabs.length), tabs.length - 1));
  });

  const screen = tabs[reducedMotion ? 0 : tab];

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-timeline" ref={timeline} aria-hidden="true" />
        <div className="hero-stage">
          <motion.div className="hero-scenery" style={{ scale: zoom }}>
            <Image className="horizon" src="/images/landing/horizon.webp" alt="" fill unoptimized fetchPriority="high" loading="eager" />
          </motion.div>
          <div className="wrap hero-row">
            <div className="intro">
              <h1>{t.title} <span>{t.highlight}</span></h1>
              <p>{t.subtitle}</p>
              <StoreLinks />
              <AppTour />
            </div>
            <div className="hero-phone">
              <motion.div className="phone-turn" style={{ rotateY: tilt, rotateZ: rotation }}>
                <AppPhone screen={screen} preview />
              </motion.div>
              <div className="phone-caption" aria-hidden="true">
                <span className="phone-progress"><motion.span style={{ scaleX: progress }} /></span>
                {t.screens[screen][0]}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="providers wrap">
        <h2>{t.services}</h2>
        <ul translate="no">
          {providers.map(([icon, name]) => (
            <li key={icon}>
              <Image src={`/images/landing/${icon}.webp`} width={36} height={36} alt="" unoptimized />
              {name}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
