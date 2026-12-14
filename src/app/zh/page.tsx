import Landing from "@/components/Landing";
import { landingMetadata } from "@/context/content";

export const metadata = landingMetadata("zh");

export default function Home() {
  return <Landing language="zh" />;
}
