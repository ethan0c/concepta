"use client";

import { useEffect } from "react";
import { PageShell } from "@/components/layout";
import { InternalHeroSection } from "@/components/sections";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageShell>
      <InternalHeroSection
        label="Error"
        title="Something went wrong"
        description="Please try again. If the problem continues, contact us and we'll help."
      >
        <div className="hero-animate delay-3 mt-8">
          <button type="button" onClick={reset} className="btn btn-primary px-6 py-3 text-sm">
            Try Again
          </button>
        </div>
      </InternalHeroSection>
    </PageShell>
  );
}
