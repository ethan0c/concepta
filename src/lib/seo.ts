import type { Metadata } from "next";
import { site } from "./site";

interface PageMetadataInput {
  /** Page title without the site name; the root layout appends it. */
  title: string;
  description: string;
  /** Route path starting with "/", e.g. "/services/it-support". */
  path: string;
}

/**
 * Builds per-page metadata: title, description, canonical URL and matching
 * Open Graph / Twitter fields. Use from every page.tsx so no page falls back
 * to the homepage's title and description.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const socialTitle = `${title} | ${site.name}`;
  // A page that sets its own openGraph replaces the root layout's, including the
  // share image picked up from src/app/opengraph-image.tsx, so name it again here.
  const shareImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${site.name} — Microsoft Azure AI Partner`,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [shareImage],
    },
  };
}
