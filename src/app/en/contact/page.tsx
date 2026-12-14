import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("contact", "en"),
  title: "Contact | SeriesTrend",
  description:
    "Contact the SeriesTrend team for support, questions, or suggestions",
};

export default function Contact() {
  return <ContactPage language="en" />;
}
