import { pageMetadata } from "@/lib/seo";
import SolutionsContent from "./SolutionsContent";

export const metadata = pageMetadata({
  title: "AI, Cybersecurity & Cloud Solutions for Regulated Industries",
  description:
    "Integrated AI, Zero Trust cybersecurity, cloud, and application solutions that help government agencies and regulated organizations modernize securely and stay compliant.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return <SolutionsContent />;
}
