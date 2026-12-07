"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit24Regular,
  CloudArrowUp24Regular,
  Code24Regular,
  DataBarVertical24Regular,
  Headset24Regular,
  ShieldCheckmark24Regular,
} from "@fluentui/react-icons";
import { PageShell } from "@/components/layout";
import { InternalHeroSection } from "@/components/sections";

interface ServiceItem {
  title: string;
  description: string;
  bullets: string[];
  icon: React.ComponentType<{ className?: string }>;
}

interface TechCategory {
  title: string;
  items: string[];
}

const services: ServiceItem[] = [
  {
    title: "Artificial Intelligence & AI Governance",
    description:
      "Responsible AI solutions built for governance, compliance, and scale. Concepta delivers AI-driven capabilities that enhance operational efficiency while maintaining strong governance, ethics, and regulatory alignment. Our approach supports both Microsoft-based AI ecosystems and broader enterprise AI environments.",
    bullets: [
      "AI-enabled workflows",
      "Intelligent automation",
      "Decision-support systems",
      "Governance & compliance alignment",
      "Azure OpenAI and multi-model integration",
      "AI risk management and lifecycle governance",
    ],
    icon: BrainCircuit24Regular,
  },
  {
    title: "Cybersecurity & Zero Trust Architecture",
    description:
      "Security strategies that protect mission-critical systems and data across hybrid and multi-cloud environments. Our cybersecurity services apply Zero Trust principles to safeguard identities, endpoints, networks, applications, and data. While Microsoft Security is a core part of our approach, we also integrate leading security platforms across identity, endpoint, network, and cloud to support diverse and regulated environments.",
    bullets: [
      "Identity & access management (Microsoft Entra ID, Okta, Ping)",
      "Endpoint protection & XDR (Microsoft Defender, CrowdStrike, SentinelOne)",
      "Network segmentation & monitoring (Azure Firewall, Palo Alto, Cisco, Fortinet)",
      "SIEM & threat detection (Microsoft Sentinel, Splunk)",
      "Cloud security posture management (Defender for Cloud, Prisma Cloud, AWS Security Hub)",
      "Zero Trust strategy & implementation aligned to NIST 800-207",
    ],
    icon: ShieldCheckmark24Regular,
  },
  {
    title: "Application & Platform Support",
    description:
      "Reliable application and platform support for continuous operations. We ensure system availability, performance, and security across enterprise and government environments. Our teams support Microsoft-based platforms as well as hybrid and legacy systems that require modernization.",
    bullets: [
      "System maintenance & optimization",
      "Platform modernization",
      "Data integration",
      "Operational support",
      "Application lifecycle management",
    ],
    icon: Code24Regular,
  },
  {
    title: "Solution Architecture & Cloud Enablement",
    description:
      "Architecting secure, scalable solutions for modern environments. Concepta designs and supports solution architectures that integrate cloud, data, and security technologies to meet mission and business needs. We specialize in Microsoft Azure but also support AWS, Google Cloud, and hybrid environments.",
    bullets: [
      "Cloud architecture & design",
      "Data & security integration",
      "Governance & compliance alignment",
      "Hybrid and multi-cloud enablement",
      "Long-term sustainability planning",
    ],
    icon: CloudArrowUp24Regular,
  },
  {
    title: "Service Desk & IT Operations Support",
    description:
      "Responsive IT support that keeps organizations running. Our service desk and IT operations support are designed for reliability, user experience, and operational continuity across hybrid, onsite, and remote environments.",
    bullets: [
      "24/7 responsive support",
      "Proactive monitoring",
      "Issue resolution",
      "Operational continuity",
      "User experience optimization",
    ],
    icon: Headset24Regular,
  },
  {
    title: "Data Management & Analytics",
    description:
      "Secure data solutions for informed decision-making. We provide comprehensive data management services including secure storage, backup, analytics, and governance for regulated environments. Our solutions support Microsoft data platforms as well as multi-cloud and open-source data ecosystems.",
    bullets: [
      "Data backup & recovery",
      "Analytics & reporting",
      "Data governance",
      "Compliance management",
      "Data integration across Azure, AWS, and hybrid systems",
    ],
    icon: DataBarVertical24Regular,
  },
];

const techCategories: TechCategory[] = [
  {
    title: "Cloud Platforms",
    items: ["Microsoft Azure", "Amazon Web Services (AWS)", "Google Cloud Platform (GCP)"],
  },
  {
    title: "Security & Zero Trust",
    items: [
      "Microsoft Sentinel (SIEM/SOAR)",
      "Microsoft Defender 365",
      "Microsoft Defender for Cloud",
      "Microsoft Defender for Endpoint",
      "Microsoft Entra ID (Azure AD)",
      "Microsoft Entra Permissions Management",
      "Microsoft Intune",
      "Microsoft Purview",
      "Azure Security Center",
      "Azure Firewall",
      "Azure DDoS Protection",
      "Azure Key Vault",
      "Azure Information Protection",
      "Azure Front Door",
      "Azure Web Application Firewall (WAF)",
      "Azure API Management",
      "Azure Monitor",
      "CrowdStrike Falcon",
      "Palo Alto Prisma Cloud",
      "Cisco Secure Firewall",
      "Splunk Enterprise Security",
    ],
  },
  {
    title: "AI, Automation & Data",
    items: [
      "Azure OpenAI Service",
      "Azure Machine Learning",
      "Python (AI/ML frameworks)",
      "Power BI",
      "Databricks",
      "Apache Spark",
      "Azure Data Factory",
      "Azure Synapse Analytics",
    ],
  },
  {
    title: "Application Development",
    items: [
      ".NET Core",
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "REST & GraphQL APIs",
      "Docker",
      "Kubernetes / AKS",
    ],
  },
  {
    title: "Databases & Storage",
    items: [
      "Microsoft SQL Server",
      "Azure Cosmos DB",
      "PostgreSQL",
      "Azure SQL",
      "Azure Blob Storage",
      "Azure Data Lake Storage",
      "AWS RDS",
    ],
  },
  {
    title: "DevOps & Automation",
    items: [
      "GitHub & GitHub Actions",
      "Azure DevOps",
      "Terraform",
      "Bicep",
      "CI/CD pipelines",
      "Infrastructure as Code (IaC)",
    ],
  },
];

export default function Services() {
  return (
    <PageShell>
      <InternalHeroSection
        label="Services"
        title="Modern IT services built for secure, regulated, and mission-critical environments"
        tagline="AI-enabled. Security-first. Mission-aligned."
        description="Concepta Innovation Services delivers modern IT solutions designed for government agencies and enterprise organizations that require strong governance, responsible AI, and operational resilience. We help teams modernize confidently while maintaining compliance, security, and mission continuity."
      />

      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--color-surface)]">
        <div className="page-container">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-3xl sm:text-4xl font-semibold concepta-section-heading mb-4"
          >
            Our Core Services
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-lg text-[var(--color-text-muted)] max-w-[680px]"
          >
            AI-enabled, security-first solutions for government and enterprise.
          </motion.p>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-2">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * index }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                className="concepta-card concepta-card-compact concepta-card-interactive group"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center text-[var(--color-link)] transition-colors duration-200 group-hover:text-[var(--color-link-hover)]">
                    <service.icon className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold concepta-heading-h3 transition-colors duration-200 group-hover:text-[var(--color-link)]">
                    {service.title}
                  </h3>
                </div>

                <p className="mt-3 text-base text-[var(--color-text-muted)] leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-sm text-[var(--color-text-muted)] leading-relaxed"
                    >
                      • {bullet}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--color-surface-subtle)]">
        <div className="page-container">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-3xl sm:text-4xl font-semibold concepta-section-heading mb-4"
          >
            Our Technology Stack
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="text-lg text-[var(--color-text-muted)] max-w-[680px]"
          >
            Modern, secure, and enterprise-ready technologies that power our solutions.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="mt-5 max-w-[980px] text-base text-[var(--color-text-muted)] leading-relaxed"
          >
            Concepta leverages a curated ecosystem of industry-leading platforms, security tools, and development frameworks to deliver secure, scalable, and mission-aligned IT services. Our technology stack reflects our commitment to responsible AI, Zero Trust security, and cloud-native modernization.
          </motion.p>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {techCategories.map((category, index) => (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * index }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                className="concepta-card concepta-card-subtle concepta-card-compact"
              >
                <h3 className="mb-3 text-lg font-semibold concepta-heading-h3">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item) => (
                    <li key={item} className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                      • {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
