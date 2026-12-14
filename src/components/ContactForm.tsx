"use client";

import { Check, CircleAlert, CircleCheck, Clock3, Copy, LoaderCircle, Mail, Send } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Language } from "@/context/content";

const labels = {
  "pt-BR": {
    copyEmail: "Copiar e-mail", emailCopied: "E-mail copiado", emailError: "Selecione e copie o e-mail.",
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
    copyEmail: "Copy email address", emailCopied: "Email address copied", emailError: "Select and copy the address.",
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
    copyEmail: "Copiar correo electrónico", emailCopied: "Correo copiado", emailError: "Selecciona y copia el correo.",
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
    copyEmail: "複製電子郵件地址", emailCopied: "已複製電子郵件地址", emailError: "請選取並複製電子郵件地址。",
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
  heading: string;
  reply: string;
  message: { label: string; placeholder: string; limit: number };
  children: ReactNode;
};

export function ContactEmail({ address, language }: Pick<Props, "address" | "language">) {
  const [result, setResult] = useState<"emailCopied" | "emailError" | null>(null);
  const t = labels[language];

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 3000);
    return () => clearTimeout(timer);
  }, [result]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(address);
      setResult("emailCopied");
    } catch {
      setResult("emailError");
    }
  }

  return (
    <div className="contact-email">
      <Mail size={19} aria-hidden="true" />
      <span>{address}</span>
      <button type="button" onClick={copyEmail} aria-label={t.copyEmail} title={t.copyEmail}>
        {result === "emailCopied" ? <Check size={17} /> : <Copy size={16} />}
      </button>
      <span role="status">{result && t[result]}</span>
    </div>
  );
}

export default function ContactForm({ language, enabled, address, heading, reply, message, children }: Props) {
  const [length, setLength] = useState(0);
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
    <form action="/api/contact" method="post" onSubmit={submit} onChange={() => setStatus(null)}
      onReset={() => setLength(0)} aria-labelledby="contact-heading">
      <h2 id="contact-heading">{heading}</h2>
      {!enabled && (
        <p className="contact-offline">{copy.offline} <strong>{address}</strong></p>
      )}
      <fieldset disabled={pending} aria-busy={pending}>
        {children}
        <div>
          <div className="contact-message">
            <label htmlFor="message">{message.label}</label>
            <span id="contact-count">{length} / {message.limit}</span>
          </div>
          <textarea id="message" name="message" placeholder={message.placeholder} rows={4}
            maxLength={message.limit} aria-describedby="contact-count" required
            onChange={(event) => setLength(event.currentTarget.value.length)} />
        </div>
        <input type="text" name="website" autoComplete="off" tabIndex={-1} hidden />
        <button type="submit" className="contact-submit">
          {pending ? copy.pending : enabled ? copy.send : copy.copy}
          {pending ? <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
            : enabled ? <Send aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </button>
      </fieldset>
      {status && !pending ? (
        <p role={failed ? "alert" : "status"} className="contact-result">
          {failed ? <CircleAlert aria-hidden="true" /> : <CircleCheck aria-hidden="true" />}
          {copy[status]}
        </p>
      ) : (
        <p className="contact-reply"><Clock3 aria-hidden="true" />{reply}</p>
      )}
    </form>
  );
}
