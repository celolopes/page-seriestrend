"use client";

import type { FormEvent, ReactNode } from "react";

function openEmailDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const topic = form.querySelector<HTMLSelectElement>('select[name="subject"]');
  const subject = topic?.selectedOptions[0]?.label ?? "SeriesTrend";
  const body = [
    data.get("message"),
    "",
    `${data.get("name")} <${data.get("email")}>`,
  ].join("\n").replace(/\r?\n/g, "\r\n");

  window.location.assign(
    `${form.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  );
}

export default function ContactForm({ children }: { children: ReactNode }) {
  return (
    <form
      action="mailto:seriestrend.app@gmail.com"
      method="post"
      encType="text/plain"
      onSubmit={openEmailDraft}
      className="space-y-6"
    >
      {children}
    </form>
  );
}
