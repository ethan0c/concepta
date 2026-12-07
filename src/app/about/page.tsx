import { pageMetadata } from "@/lib/seo";
import AboutContent from "./AboutContent";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Mission-aligned IT for secure, regulated, and mission-critical environments through AI-enabled automation, cybersecurity, cloud, and professional IT services.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutContent />;
}
