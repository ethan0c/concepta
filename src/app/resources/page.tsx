import { pageMetadata } from "@/lib/seo";
import ResourcesContent from "./ResourcesContent";

export const metadata = pageMetadata({
  title: "Resources & Insights: Zero Trust, AI, Cloud & Compliance",
  description:
    "Insights, case studies, and compliance frameworks covering Zero Trust, AI governance, cloud migration, HIPAA, FISMA, NIST RMF, NIST 800-171, and CMMC.",
  path: "/resources",
});

export default function ResourcesPage() {
  return <ResourcesContent />;
}
