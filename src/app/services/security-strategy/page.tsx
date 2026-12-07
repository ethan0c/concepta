import { pageMetadata } from "@/lib/seo";
import SecurityStrategyContent from "./SecurityStrategyContent";

export const metadata = pageMetadata({
  title: "Cybersecurity & Zero Trust Architecture",
  description:
    "Zero Trust cybersecurity services that protect identities, endpoints, networks, applications, and data for government and regulated organizations.",
  path: "/services/security-strategy",
});

export default function SecurityStrategyPage() {
  return <SecurityStrategyContent />;
}
