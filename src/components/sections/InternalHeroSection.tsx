import HeroBackground from "@/components/HeroBackground";

interface InternalHeroSectionProps {
  /** Short eyebrow label above the title. */
  label: string;
  /** Rendered as the page's single <h1>. */
  title: string;
  /** Optional one-line emphasis between title and description. */
  tagline?: string;
  description?: string;
  children?: React.ReactNode;
}

/**
 * Hero for every internal page. Entrance animation is pure CSS (.hero-animate
 * in globals.css), so this renders on the server with no client JavaScript.
 */
export default function InternalHeroSection({
  label,
  title,
  tagline,
  description,
  children,
}: InternalHeroSectionProps) {
  return (
    <section className="hero-band relative isolate overflow-hidden py-14 sm:py-16 lg:py-20">
      <HeroBackground />
      <div className="page-container relative z-10">
        <div className="max-w-[680px]">
          <p className="hero-animate text-sm font-medium uppercase tracking-[0.24em] text-[var(--brand-cyan)]">
            {label}
          </p>
          <h1 className="hero-animate delay-1 mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-[var(--brand-navy)]">
            {title}
          </h1>
          {tagline && (
            <p className="hero-animate delay-2 hero-body mt-6 text-base sm:text-lg font-medium leading-relaxed">
              {tagline}
            </p>
          )}
          {description && (
            <p className="hero-animate delay-3 mt-6 text-base sm:text-lg leading-relaxed text-[var(--color-hero-body-muted)]">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
