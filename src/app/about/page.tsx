import Image from "next/image";
import Link from "next/link";
import React from "react";
import { EXPERIENCES, PROFILE, TIMELINE_PROJECTS } from "@/data/portfolio";

const SKILL_GROUPS = [
  {
    category: "Product Design",
    items: [
      "B2B / B2C",
      "End-to-End 0–1",
      "Information Architecture",
      "User Flows",
      "Wireframing & Prototyping",
      "Accessibility (WCAG)",
    ],
  },
  {
    category: "Research & Discovery",
    items: [
      "User Research",
      "User Interviews",
      "Usability Testing",
      "Journey Mapping",
      "Competitive Analysis",
    ],
  },
  {
    category: "Strategy & Systems",
    items: [
      "PRDs & User Stories",
      "Product Roadmaps",
      "Design Tokens",
      "Component Libraries",
      "Design QA & Handoff",
    ],
  },
  {
    category: "Tools & Technology",
    items: [
      "Figma",
      "Claude",
      "ChatGPT",
      "Lovable",
      "Notion",
      "Blender",
      "Slack",
      "Trello",
    ],
  },
];

const CERTIFICATIONS = [
  {
    title: "UI/UX Design Specialization",
    issuer: "California Institute of Arts",
  },
  {
    title: "Become a User Experience Designer",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Become an Interaction Designer",
    issuer: "LinkedIn Learning",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-dvh w-full bg-[#08090a] text-[#8a8f98]">
      {/* Subtle Linear top ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% -12%, rgba(94, 106, 210, 0.085), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col gap-12 px-6 pt-8 pb-24 min-[960px]:grid min-[960px]:grid-cols-[320px_minmax(0,1fr)] min-[960px]:gap-20 min-[960px]:px-10 min-[960px]:py-0">
        {/* Left Sticky Rail (matches sadeghparizad.com/about) */}
        <aside className="flex flex-col justify-between min-[960px]:sticky min-[960px]:top-0 min-[960px]:h-dvh min-[960px]:py-12">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              aria-label="Back to home"
              className="linear-pill inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
            >
              <span>← Home</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col min-[960px]:my-auto">
            <div className="flex items-center gap-4 min-[960px]:flex-col min-[960px]:items-start min-[960px]:gap-5">
              <div className="group relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-2xl border border-[#23252a] bg-[#141516] ring-1 ring-white/[0.04] min-[960px]:h-[56px] min-[960px]:w-[56px]">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fill
                  sizes="56px"
                  priority
                  className="object-cover object-top grayscale contrast-[1.08] transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>

              <div>
                <p className="text-[20px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#62666d] min-[960px]:text-[26px]">
                  About
                </p>
                <h1 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#f7f8f8] min-[960px]:text-[28px]">
                  {PROFILE.name}
                </h1>
              </div>
            </div>

            <p className="mt-4 font-mono text-[12.5px] text-[#62666d]">
              {PROFILE.role} · {PROFILE.location}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#23252a] pt-5 text-[13.5px] font-medium text-[#62666d]">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d0d6e0] transition-colors hover:text-[#f7f8f8]"
              >
                LinkedIn ↗
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-[#f7f8f8]"
              >
                Email ↗
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="transition-colors hover:text-[#f7f8f8]"
              >
                +91 95942 63547
              </a>
            </div>
          </div>

          <div className="hidden h-9 min-[960px]:block" aria-hidden="true" />
        </aside>

        {/* Right Scrollable Narrative Column */}
        <main className="flex max-w-[540px] flex-col gap-12 min-[960px]:py-20">
          {/* Personal Narrative */}
          <section className="space-y-4 text-[15.5px] leading-[27px] font-medium text-[#8a8f98]">
            <p>
              I started with a{" "}
              <span className="text-[#d0d6e0]">
                Bachelor’s in Information Technology
              </span>{" "}
              from the University of Mumbai, curious about how software works
              under the hood — and quickly realized I cared just as much about
              how people actually feel using it.
            </p>
            <p>
              Over the last{" "}
              <span className="text-[#d0d6e0]">5+ years</span>, I’ve gone from
              mapping early marketplace flows for a remote team in Sweden to
              owning end-to-end 0–1 product design at Tyrannix across{" "}
              <span className="text-[#d0d6e0]">
                LegalTech, FinTech, PropTech, PetCare, Media &amp; Games
              </span>
              .
            </p>
          </section>

          {/* Tilted Snapshot Cards (Linear-dark polaroid motif inspired by reference) */}
          <section
            aria-label="Design snapshots"
            className="grid grid-cols-3 gap-3 py-2 sm:gap-4"
          >
            <div className="group -rotate-3 rounded-xl border border-[#23252a] bg-[#141516] p-2 pb-3 shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0f1011]">
                <Image
                  src="/projects/adchecker/overview.webp"
                  alt="AdChecker AI Workspace"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#8a8f98]">
                LegalTech AI
              </p>
            </div>

            <div className="group z-10 translate-y-1 rotate-1 rounded-xl border border-[#34343a] bg-[#191a1b] p-2 pb-3 shadow-[0_18px_36px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0f1011]">
                <Image
                  src="/avatar.jpg"
                  alt="Shubham Redkar"
                  fill
                  sizes="180px"
                  className="object-cover object-top grayscale group-hover:grayscale-0"
                />
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#d0d6e0]">
                Mumbai · 5+ yrs
              </p>
            </div>

            <div className="group rotate-3 rounded-xl border border-[#23252a] bg-[#141516] p-2 pb-3 shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0f1011]">
                <Image
                  src="/projects/realx/landing.png"
                  alt="RealX Fractional Real Estate"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#8a8f98]">
                0–1 Products
              </p>
            </div>
          </section>

          <section className="space-y-4 text-[15.5px] leading-[27px] font-medium text-[#8a8f98]">
            <p>
              I enjoy messy, ambiguous problems: sitting with lawyers to untangle
              compliance workflows, turning WhatsApp-based operations into a
              zero-error web tracker, or building a reusable component library
              that cuts design and engineering rework by{" "}
              <span className="text-[#d0d6e0]">70–80%</span>.
            </p>
          </section>

          {/* Work Experience */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono text-[12px] tracking-wider text-[#62666d] uppercase">
              Work Experience
            </h2>

            <div className="divide-y divide-[#23252a] border-y border-[#23252a]">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="group -mx-3 rounded-lg px-3 py-5 transition-colors hover:bg-[#0f1011]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-[15.5px] font-semibold text-[#f7f8f8]">
                        {exp.company.replace("/", "")}
                      </h3>
                      <p className="text-[13.5px] text-[#8a8f98]">
                        {exp.role} · {exp.focus}
                      </p>
                    </div>
                    <span className="font-mono text-[12px] text-[#62666d] tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[13.5px] leading-[22px] text-[#8a8f98]">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono text-[12px] tracking-wider text-[#62666d] uppercase">
              Selected Projects
            </h2>

            <div className="divide-y divide-[#23252a] border-y border-[#23252a]">
              {TIMELINE_PROJECTS.map((project) => {
                const hasCaseStudy = [
                  "ai-legal-tech",
                  "adchecker",
                  "pupperazy",
                  "realx",
                ].includes(project.slug);

                const rowContent = (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        style={{ backgroundColor: project.accent }}
                        className="h-2 w-2 shrink-0 rounded-full"
                      />
                      <div>
                        <span className="text-[14.5px] font-medium text-[#f7f8f8]">
                          {project.title}
                        </span>
                        <p className="text-[13px] text-[#8a8f98]">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[12px] text-[#62666d]">
                      {project.dateLabel} {hasCaseStudy ? "↗" : ""}
                    </span>
                  </div>
                );

                return hasCaseStudy ? (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="-mx-3 block rounded-lg px-3 py-3.5 transition-colors hover:bg-[#0f1011]"
                  >
                    {rowContent}
                  </Link>
                ) : (
                  <div key={project.id} className="-mx-3 px-3 py-3.5">
                    {rowContent}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Skills & Toolbox */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono text-[12px] tracking-wider text-[#62666d] uppercase">
              Skills &amp; Toolbox
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4"
                >
                  <h3 className="font-mono text-[11.5px] text-[#f7f8f8]">
                    {group.category}
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#23252a] bg-[#141516] px-2 py-0.5 text-[12px] text-[#8a8f98]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <section className="flex flex-col gap-4">
            <h2 className="font-mono text-[12px] tracking-wider text-[#62666d] uppercase">
              Education &amp; Certifications
            </h2>
            <div className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4">
              <p className="text-[14.5px] font-medium text-[#f7f8f8]">
                {PROFILE.education}
              </p>
              <ul className="mt-3 space-y-2 border-t border-[#23252a] pt-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px]"
                  >
                    <span className="text-[#d0d6e0]">{cert.title}</span>
                    <span className="font-mono text-[11.5px] text-[#62666d]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Footer */}
          <footer className="flex items-center justify-between border-t border-[#23252a] pt-6">
            <p className="text-[14px] text-[#62666d]">
              Mumbai, India · Open to product design roles
            </p>
            <Link
              href="/"
              className="linear-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
            >
              <span>← Back to Timeline</span>
            </Link>
          </footer>
        </main>
      </div>
    </div>
  );
}
