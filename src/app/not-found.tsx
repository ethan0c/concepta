import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout";
import { InternalHeroSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageShell>
      <InternalHeroSection
        label="404"
        title="We couldn't find that page"
        description="The page may have moved or the link may be out of date."
      >
        <div className="hero-animate delay-3 mt-8 flex flex-col sm:flex-row gap-4">
          <Link href="/" className="btn btn-primary px-6 py-3 text-sm">
            Back to Home
          </Link>
          <Link href="/contact" className="btn btn-secondary px-6 py-3 text-sm">
            Talk to an Expert
          </Link>
        </div>
      </InternalHeroSection>
    </PageShell>
  );
}
