import Image from "next/image";

/**
 * Shared backdrop for the home hero and every internal page hero, so the top
 * of each page belongs to one family. The white wash (.hero-overlay) keeps
 * text readable over the photo.
 */
export default function HeroBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <Image
        src="/assets/hero-page.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="hero-overlay absolute inset-0" />
    </div>
  );
}
