"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { Language } from "@/context/content";

const labels = {
  "pt-BR": {
    intro: "Envie sua mensagem por aqui. Vamos responder pelo e-mail informado.",
    send: "Enviar mensagem",
    pending: "Enviando…",
    success: "Mensagem enviada. Obrigado pelo contato!",
    invalid: "Confira o nome, o e-mail, o assunto e a mensagem.",
    limited: "Muitas tentativas. Aguarde um minuto e tente de novo.",
    error: "Não foi possível confirmar o envio. Tente novamente mais tarde.",
    offline: "O envio direto está indisponível. Copie a mensagem e envie para",
    copy: "Copiar mensagem",
    copied: "Mensagem copiada. Cole no seu e-mail para enviar.",
    copyError: "Não foi possível copiar. Selecione e copie o texto manualmente.",
  },
  en: {
    intro: "Send us a message here. We’ll reply to the email address you provide.",
    send: "Send message",
    pending: "Sending…",
    success: "Message sent. Thanks for getting in touch!",
    invalid: "Check your name, email address, subject and message.",
    limited: "Too many attempts. Wait a minute and try again.",
    error: "We couldn’t confirm your message was sent. Please try again later.",
    offline: "Direct sending is unavailable. Copy your message and email it to",
    copy: "Copy message",
    copied: "Message copied. Paste it into your email to send it.",
    copyError: "Couldn’t copy the message. Select and copy the text manually.",
  },
  es: {
    intro: "Envíanos tu mensaje desde aquí. Te responderemos al correo que indiques.",
    send: "Enviar mensaje",
    pending: "Enviando…",
    success: "Mensaje enviado. ¡Gracias por escribirnos!",
    invalid: "Revisa el nombre, el correo electrónico, el asunto y el mensaje.",
    limited: "Demasiados intentos. Espera un minuto y vuelve a intentarlo.",
    error: "No pudimos confirmar el envío. Inténtalo de nuevo más tarde.",
    offline: "El envío directo no está disponible. Copia el mensaje y envíalo a",
    copy: "Copiar mensaje",
    copied: "Mensaje copiado. Pégalo en tu correo para enviarlo.",
    copyError: "No se pudo copiar el mensaje. Selecciona y copia el texto manualmente.",
  },
  zh: {
    intro: "請在這裡留言，我們會回覆至您提供的電子郵件信箱。",
    send: "傳送訊息",
    pending: "傳送中…",
    success: "訊息已送出，感謝您的來信！",
    invalid: "請確認姓名、電子郵件地址、主題和訊息內容。",
    limited: "嘗試次數過多，請稍候一分鐘再試。",
    error: "無法確認訊息是否已送出，請稍後再試。",
    offline: "目前無法直接傳送，請複製訊息並寄至",
    copy: "複製訊息",
    copied: "訊息已複製，請貼到電子郵件中寄出。",
    copyError: "無法複製訊息，請手動選取並複製文字。",
  },
} satisfies Record<Language, Record<string, string>>;

type Status = "pending" | "success" | "invalid" | "limited" | "error" | "copied" | "copyError";
type Props = {
  language: Language;
  enabled: boolean;
  address: string;
  children: ReactNode;
};

export default function ContactForm({ language, enabled, address, children }: Props) {
  const copy = labels[language];
  const [status, setStatus] = useState<Status | null>(null);
  const pending = status === "pending";
  const failed = status && !pending && status !== "success" && status !== "copied";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (!enabled) {
      const topic = form.querySelector<HTMLSelectElement>("#subject")?.selectedOptions[0].label;
      const text = [topic, "", data.get("message"), "", `${data.get("name")} <${data.get("email")}>`];
      try {
        await navigator.clipboard.writeText(text.join("\n"));
        setStatus("copied");
      } catch {
        setStatus("copyError");
      }
      return;
    }

    setStatus("pending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), language }),
      });
      if (response.ok && (await response.json()).ok === true) {
        form.reset();
        setStatus("success");
      } else if (response.status === 400) {
        setStatus("invalid");
      } else if (response.status === 429) {
        setStatus("limited");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form action="/api/contact" method="post" onSubmit={submit} onChange={() => setStatus(null)}>
      <p className="text-gray-600 mb-8">
        {enabled ? copy.intro : <>{copy.offline} <strong className="break-all select-all">{address}</strong></>}
      </p>
      <fieldset className="space-y-6 min-w-0" disabled={pending} aria-busy={pending}>
        {children}
        <input type="text" name="website" autoComplete="off" tabIndex={-1} hidden />
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? copy.pending : enabled ? copy.send : copy.copy}
        </button>
      </fieldset>
      {status && !pending && (
        <p role={failed ? "alert" : "status"} className={`mt-4 text-sm ${failed ? "text-red-700" : "text-green-800"}`}>
          {copy[status]}
        </p>
      )}
    </form>
  );
}
