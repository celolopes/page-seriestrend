import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { pageAlternates } from "@/lib/site-seo";

export const metadata: Metadata = {
  alternates: pageAlternates("contact", "zh-Hant"),
  title: "聯絡我們 | SeriesTrend",
  description: "如需支援、詢問問題或提出建議，請聯絡 SeriesTrend 團隊。",
};

export default function Contact() {
  return <ContactPage language="zh" />;
}
