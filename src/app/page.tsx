import Landing from "@/components/Landing";
import { landingMetadata } from "@/context/content";

export const metadata = landingMetadata("pt-BR");

export default function Home() {
  return <Landing language="pt-BR" />;
}
