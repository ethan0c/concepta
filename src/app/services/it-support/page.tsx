import { pageMetadata } from "@/lib/seo";
import ITSupportContent from "./ITSupportContent";

export const metadata = pageMetadata({
  title: "Service Desk & IT Operations Support",
  description:
    "Responsive service desk and IT operations support with proactive monitoring and fast issue resolution for hybrid, onsite, and remote environments.",
  path: "/services/it-support",
});

export default function ITSupportPage() {
  return <ITSupportContent />;
}
