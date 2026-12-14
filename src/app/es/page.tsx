import Landing from "@/components/Landing";
import { landingMetadata } from "@/context/content";

export const metadata = landingMetadata("es");

export default function Home() {
  return <Landing language="es" />;
}
