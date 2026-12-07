import Header from "@/components/Header";
import Footer from "./Footer";

interface PageShellProps {
  children: React.ReactNode;
}

/** Wraps every page with the shared header, main landmark and footer. */
export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-[var(--color-page-bg)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--color-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-primary)]"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" className="pt-16 md:pt-[72px] lg:pt-20">{children}</main>
      <Footer />
    </div>
  );
}
