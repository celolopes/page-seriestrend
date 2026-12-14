import nodemailer from "nodemailer";
import type { Language } from "@/context/content";

export const contactAddress = "seriestrend.app@gmail.com";
export const contactLimits = { name: 100, email: 254, message: 5000 };
export const contactEnabled = Boolean(process.env.CONTACT_GMAIL_APP_PASSWORD?.trim());

const subjects = {
  support: "Suporte técnico",
  suggestion: "Sugestão",
  feedback: "Feedback",
  partnership: "Parcerias",
  other: "Outro",
};
const languages = {
  "pt-BR": "Português",
  en: "Inglês",
  es: "Espanhol",
  zh: "Chinês tradicional",
} satisfies Record<Language, string>;

function isKey<T extends object>(object: T, key: unknown): key is keyof T {
  return typeof key === "string" && Object.hasOwn(object, key);
}

export function parseContact(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const { name, email, subject, message, language, website } = data as Record<string, unknown>;
  if (
    Object.keys(data).length !== 6 || website !== "" ||
    !isKey(subjects, subject) || !isKey(languages, language) ||
    typeof name !== "string" || !name.trim() || name.length > contactLimits.name ||
    /[\r\n\0]/.test(name) ||
    typeof email !== "string" || email.length > contactLimits.email ||
    !/^[a-z0-9_+.'%-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
    typeof message !== "string" || !message.trim() || message.length > contactLimits.message ||
    message.includes("\0")
  ) return null;

  return {
    from: { name: "SeriesTrend", address: contactAddress },
    to: contactAddress,
    replyTo: email,
    subject: `[SeriesTrend] ${subjects[subject]}`,
    text: [
      `Nome: ${name.trim()}`,
      `E-mail: ${email}`,
      `Idioma: ${languages[language]}`,
      "",
      message.trim(),
    ].join("\n"),
  };
}

export async function sendContact(mail: NonNullable<ReturnType<typeof parseContact>>) {
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: contactAddress,
      pass: process.env.CONTACT_GMAIL_APP_PASSWORD?.replace(/\s/g, ""),
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });
  const result = await transport.sendMail(mail);
  return result.accepted.includes(contactAddress);
}
