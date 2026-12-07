"use client";

import { useState, useEffect, useRef } from "react";
import { Navigation24Regular, Dismiss24Regular, ChevronRight24Regular, Call24Regular } from "@fluentui/react-icons";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Solutions", href: "/solutions" },
  { name: "Services", href: "/services" },
  { name: "Resources", href: "/resources" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks = [
  { name: "Security Strategy", href: "/services/security-strategy" },
  { name: "IT Support", href: "/services/it-support" },
];

const MOBILE_MENU_ID = "mobile-menu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    const handleScroll = () => setScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // While the menu is open: lock page scroll, close on Escape, keep Tab inside the panel.
  useEffect(() => {
    if (!isMobileMenuOpen) {
      // Return focus to the toggle only when the menu was actually closed by the user.
      if (wasOpenRef.current) menuButtonRef.current?.focus();
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll<HTMLElement>("a[href], button");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string): boolean =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header
        className={`fixed w-full z-50 border-b border-[var(--color-header-divider)] bg-[var(--color-surface)] transition-shadow duration-300 ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <div className="page-container">
          <div className="flex justify-between items-center h-16 md:h-[72px] lg:h-20 lg:grid lg:grid-cols-3 lg:gap-6">
            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              className="lg:hidden p-2 -ml-2 text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              <Navigation24Regular className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Logo */}
            <div className="flex items-center flex-1 lg:flex-none justify-center lg:justify-self-start lg:justify-start">
              <Link href="/" className="hover:opacity-80 transition-opacity flex items-center">
                <Image
                  src="/logo-new.png"
                  alt={`${site.name} home`}
                  width={1280}
                  height={1280}
                  sizes="140px"
                  priority
                  className="h-[53px] sm:h-[57px] lg:h-[63px] w-[112px] sm:w-[126px] lg:w-[140px] object-cover object-center"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav aria-label="Main" className="hidden lg:flex items-center justify-center gap-2 lg:justify-self-center">
              {navigationItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? "text-[var(--color-link)]"
                        : "text-[var(--color-primary)] hover:text-[var(--brand-cyan)]"
                    }`}
                  >
                    {item.name}
                    {active && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-[var(--color-link)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-3 shrink-0 lg:justify-self-end">
              <a
                href={site.phoneHref}
                aria-label={`Call us at ${site.phone}`}
                className="btn btn-secondary hidden lg:inline-flex px-4 sm:px-5 py-2 text-sm"
              >
                <Call24Regular className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden xl:inline">Call us</span>
                <span className="xl:hidden">Call</span>
                <span className="hidden 2xl:inline">{site.phone}</span>
              </a>
              <Link href="/contact" className="btn btn-primary px-4 sm:px-5 py-2 text-xs sm:text-sm">
                <span className="hidden sm:inline">Talk to an Expert</span>
                <span className="sm:hidden">Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={closeMenu}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar — `inert` keeps its links out of the tab order while it is off-screen */}
      <motion.div
        ref={menuRef}
        id={MOBILE_MENU_ID}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!isMobileMenuOpen}
        initial={false}
        animate={{ x: isMobileMenuOpen ? 0 : "-100%" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed left-0 top-0 h-full w-[300px] max-w-[85vw] bg-[var(--color-surface)] z-50 lg:hidden overflow-y-auto ${
          isMobileMenuOpen ? "shadow-2xl" : ""
        }`}
      >
        <div className="flex flex-col min-h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
            <span className="text-sm font-semibold text-[var(--color-text-strong)]">{site.name}</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              className="text-[var(--color-text-subtle)] hover:text-[var(--color-text-muted)] p-1.5 hover:bg-[var(--color-surface-muted)]"
              aria-label="Close menu"
            >
              <Dismiss24Regular className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 py-2">
            <nav aria-label="Mobile" className="px-2">
              {navigationItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between w-full py-3 px-4 text-[15px] transition-colors ${
                      active
                        ? "text-[var(--color-link)] bg-[var(--color-primary-tint)] font-medium"
                        : "text-[var(--color-text)] hover:text-[var(--color-link)] hover:bg-[var(--color-surface-subtle)]"
                    }`}
                  >
                    {item.name}
                    <ChevronRight24Regular className="w-4 h-4 text-[var(--color-text-faint)]" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-[var(--color-border)] mx-4 my-3" />

            {/* Service Links */}
            <div className="px-2">
              <p className="px-4 text-[11px] font-semibold text-[var(--color-text-subtle)] uppercase tracking-wider mb-1">Services</p>
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-2.5 px-4 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-link)] hover:bg-[var(--color-surface-subtle)] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-[var(--color-border)] space-y-3">
            <div className="text-xs text-[var(--color-text-subtle)] space-y-1">
              <a href={site.phoneHref} className="block hover:text-[var(--color-link)]">{site.phone}</a>
              <a href={`mailto:${site.email}`} className="block hover:text-[var(--color-link)]">{site.email}</a>
            </div>
            <Link href="/contact" onClick={closeMenu} className="btn btn-primary w-full py-3 text-sm">
              Talk to an Expert
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  );
}
