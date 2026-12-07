import { pageMetadata } from "@/lib/seo";
import ContactContent from "./ContactContent";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Talk to Concepta Innovation Services about AI, cybersecurity, cloud, and IT support. Call (877) 594-1944 or send a message to our Rockville, Maryland team.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactContent />;
}
