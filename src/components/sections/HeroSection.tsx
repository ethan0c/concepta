import Link from "next/link";
import HeroBackground from "@/components/HeroBackground";

export default function HeroSection() {
  return (
    <section className="hero">
      <HeroBackground />

      <div className="hero-content page-container">
        <div className="hero-inner flex items-center">
          <div>
            <h1 className="hero-title hero-headline font-semibold tracking-tight">
              Modern IT solutions for secure, regulated, and mission-critical environments
            </h1>

            <p className="hero-body hero-subheadline leading-relaxed font-light">
              AI-enabled. Security-first. Mission-aligned.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href="/contact"
                className="btn btn-primary hero-cta text-sm"
              >
                Talk to an Expert
                <svg className="w-4 h-4 shrink-0" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <Link
                href="/solutions"
                className="btn btn-secondary hero-cta text-sm"
              >
                Explore Our Capabilities
                <svg className="w-4 h-4 shrink-0" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            <p className="hero-body-muted mt-5 text-xs sm:text-sm leading-relaxed">
              Designed for organizations operating in secure, governed, and mission‑critical environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
