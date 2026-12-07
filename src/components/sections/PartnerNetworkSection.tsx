"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Partner {
  name: string;
  src: string;
  /** intrinsic pixel size of the source file, so the browser can reserve space */
  width: number;
  height: number;
  displayHeight: number;
  /** px of extra horizontal padding inside the logo safe-area */
  padX: number;
  /** if false → grayscale + low opacity, hover restores */
  fullColor: boolean;
}

const partners: Partner[] = [
  {
    name: "Microsoft AI Cloud Partner",
    src: "/assets/partners/microsoft-ai-cloud-partner.svg",
    width: 360,
    height: 88,
    displayHeight: 48,
    padX: 10,
    fullColor: true,
  },
  {
    name: "AWS",
    src: "/assets/partners/aws-logo.png",
    width: 2400,
    height: 2400,
    displayHeight: 40,
    padX: 8,
    fullColor: false,
  },
  {
    name: "Google Cloud",
    src: "/assets/partners/google-cloud-logo.jpg",
    width: 840,
    height: 569,
    displayHeight: 40,
    padX: 8,
    fullColor: false,
  },
  {
    name: "Cisco",
    src: "/assets/partners/cisco-logo.png",
    width: 3840,
    height: 2160,
    displayHeight: 40,
    padX: 8,
    fullColor: false,
  },
  {
    name: "NetApp",
    src: "/assets/partners/netapp-logo.jpg",
    width: 840,
    height: 1005,
    displayHeight: 40,
    padX: 8,
    fullColor: false,
  },
  {
    name: "AvePoint",
    src: "/assets/partners/avepoint-logo.png",
    width: 1000,
    height: 225,
    displayHeight: 40,
    padX: 8,
    fullColor: false,
  },
];

function PartnerLogo({ partner }: { partner: Partner }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    // Text fallback: clean, legible brandname until asset file is added
    return (
      <span
        className="font-semibold tracking-tight concepta-logo-fallback select-none"
        style={{ fontSize: Math.round(partner.displayHeight * 0.38) }}
      >
        {partner.name}
      </span>
    );
  }

  return (
    <Image
      src={partner.src}
      alt={partner.name}
      width={partner.width}
      height={partner.height}
      sizes="160px"
      style={{ height: partner.displayHeight, width: "auto" }}
      className={
        partner.fullColor
          ? "concepta-logo-full"
          : "concepta-logo-muted"
      }
      onError={() => setErrored(true)}
    />
  );
}

export default function PartnerNetworkSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[var(--color-surface)]">
      <div className="page-container">
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-3xl sm:text-4xl font-semibold concepta-section-heading mb-4"
          >
            Our Partner Network
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed"
          >
            Trusted relationships with leading technology providers strengthen our ability to deliver secure, scalable, and compliant solutions.
          </motion.p>
        </div>

        {/* Logo row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="flex flex-wrap items-center gap-x-10 gap-y-8 sm:gap-x-14"
        >
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center"
              style={{ paddingLeft: partner.padX, paddingRight: partner.padX }}
            >
              <PartnerLogo partner={partner} />
            </div>
          ))}
        </motion.div>

        {/* Footer microcopy */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="mt-10 sm:mt-12 text-xs sm:text-sm text-[var(--color-text-subtle)] leading-relaxed max-w-2xl"
        >
          Certified partnerships that enhance our capabilities across AI, cloud, cybersecurity, and modern infrastructure.
        </motion.p>
      </div>
    </section>
  );
}
