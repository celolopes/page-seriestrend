"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, List } from "lucide-react";

type Props = {
  sections: { id: string; title: string }[];
  label: string;
};

export default function LegalContents({ sections, label }: Props) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id));

    function update() {
      const top = (toggle.current?.offsetHeight ?? 0) + 52;
      let current = 0;
      for (const [index, heading] of headings.entries()) {
        if (heading && heading.getBoundingClientRect().top <= top) current = index;
      }
      // Short final sections can reach the bottom before they reach the top.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        const target = headings.findIndex((heading) =>
          heading && location.hash === "#" + heading.id && heading.getBoundingClientRect().top >= 0
        );
        current = target >= 0 ? target : headings.length - 1;
      }
      setActive(current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [sections]);

  useEffect(() => {
    const container = list.current;
    const item = container?.children[active];
    if (!container || !(item instanceof HTMLElement) || !container.clientHeight) return;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    if (top < container.scrollTop) container.scrollTop = top;
    if (bottom > container.scrollTop + container.clientHeight) container.scrollTop = bottom - container.clientHeight;
  }, [active, expanded]);

  useEffect(() => {
    if (!expanded) return;
    list.current?.scrollIntoView({ block: "nearest" });

    function outside(event: Event) {
      if (!menu.current?.contains(event.target as Node)) setExpanded(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  return (
    <nav ref={menu} className="legal-contents" aria-label={label}>
      <div className="legal-index-title"><List size={19} aria-hidden="true" />{label}</div>
      <button ref={toggle} type="button" aria-expanded={expanded} aria-controls="legal-index"
        onClick={() => setExpanded(!expanded)}>
        <List size={19} aria-hidden="true" />{label}
        <span>{active + 1} / {sections.length}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <ol id="legal-index" ref={list}>
        {sections.map(({ id, title }, index) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === index ? "location" : undefined}
              onClick={() => setExpanded(false)}>
              {title.replace(/^\d+\.\s+/, "")}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
