import { pageMetadata } from "@/lib/seo";
import ServicesContent from "./ServicesContent";

export const metadata = pageMetadata({
  title: "IT Services: AI Governance, Zero Trust, Cloud & Support",
  description:
    "Modern IT services for government and enterprise: AI and AI governance, Zero Trust cybersecurity, application and platform support, service desk, cloud architecture, and data.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesContent />;
}
