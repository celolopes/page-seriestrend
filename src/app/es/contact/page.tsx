import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("contact", "es"),
  title: "Contacto | SeriesTrend",
  description:
    "Contacta con el equipo de SeriesTrend para soporte, preguntas o sugerencias",
};

export default function Contact() {
  return <ContactPage language="es" />;
}
