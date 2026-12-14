import type { Language } from "./content";

const pt = {
  back: "Voltar ao início",
  title: "Fale com a gente",
  intro: "Tem uma dúvida, uma sugestão ou uma proposta de parceria? Escreva para a equipe do SeriesTrend.",
  hours: "Horário de atendimento",
  schedule: ["Segunda a sexta, das 9h às 18h", "Sábado, das 9h às 13h", "Domingo, fechado"],
  heading: "Como podemos ajudar?",
  name: "Nome", nameHint: "Seu nome",
  email: "E-mail", emailHint: "voce@exemplo.com",
  subject: "Assunto", subjectHint: "Selecione um assunto",
  topics: {
    support: "Suporte técnico", suggestion: "Sugestão", feedback: "Feedback",
    partnership: "Parcerias", other: "Outro",
  },
  message: "Mensagem", messageHint: "Escreva sua mensagem aqui…",
  reply: "Resposta por e-mail em até 24 horas úteis.",
};

export const contactContent: Record<Language, typeof pt> = {
  "pt-BR": pt,
  en: {
    back: "Back to home",
    title: "Get in touch",
    intro: "Have a question about the app, an idea or a partnership proposal? Send the SeriesTrend team a message.",
    hours: "Support hours",
    schedule: ["Monday to Friday, 9 AM to 6 PM", "Saturday, 9 AM to 1 PM", "Closed on Sundays"],
    heading: "How can we help?",
    name: "Name", nameHint: "Your name",
    email: "Email", emailHint: "you@example.com",
    subject: "Subject", subjectHint: "Select a subject",
    topics: {
      support: "Technical support", suggestion: "Suggestion", feedback: "Feedback",
      partnership: "Partnership", other: "Other",
    },
    message: "Message", messageHint: "Write your message here…",
    reply: "We reply by email within 24 business hours.",
  },
  es: {
    back: "Volver al inicio",
    title: "Hablemos",
    intro: "¿Tienes una duda sobre la app, una sugerencia o una propuesta de colaboración? Escribe al equipo de SeriesTrend.",
    hours: "Horario de atención",
    schedule: ["De lunes a viernes, de 9:00 a 18:00", "Sábados, de 9:00 a 13:00", "Domingos cerrado"],
    heading: "¿Cómo podemos ayudarte?",
    name: "Nombre", nameHint: "Tu nombre",
    email: "Correo electrónico", emailHint: "tu@ejemplo.com",
    subject: "Asunto", subjectHint: "Selecciona un asunto",
    topics: {
      support: "Soporte técnico", suggestion: "Sugerencia", feedback: "Comentarios",
      partnership: "Colaboración", other: "Otro",
    },
    message: "Mensaje", messageHint: "Escribe tu mensaje aquí…",
    reply: "Te responderemos por correo en 24 horas hábiles como máximo.",
  },
  zh: {
    back: "返回首頁",
    title: "聯絡我們",
    intro: "對 App 有疑問、想提供建議或洽談合作嗎？歡迎留言給 SeriesTrend 團隊。",
    hours: "服務時間",
    schedule: ["週一至週五上午 9 點至下午 6 點", "週六上午 9 點至下午 1 點", "週日休息"],
    heading: "需要什麼協助？",
    name: "姓名", nameHint: "您的姓名",
    email: "電子郵件", emailHint: "you@example.com",
    subject: "主題", subjectHint: "選擇主題",
    topics: {
      support: "技術支援", suggestion: "建議", feedback: "回饋",
      partnership: "合作", other: "其他",
    },
    message: "訊息", messageHint: "請輸入您的訊息…",
    reply: "我們會在 24 個工作小時內以電子郵件回覆您。",
  },
};
