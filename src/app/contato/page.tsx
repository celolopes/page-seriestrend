import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("contact", "pt-BR"),
  title: "Contato | SeriesTrend",
  description:
    "Entre em contato com a equipe do SeriesTrend para suporte, dúvidas ou sugestões",
};

export default function Contact() {
  return <ContactPage language="pt-BR" />;
}
