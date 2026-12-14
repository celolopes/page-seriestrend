import Landing from "@/components/Landing";
import { landingMetadata } from "@/context/content";

export const metadata = landingMetadata("en");

export default function Home() {
  return <Landing language="en" />;
}
