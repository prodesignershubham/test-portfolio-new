import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  DownloadIcon,
  LinkedInInlineIcon,
  MailInlineIcon,
} from "@/components/BrandIcons";
import { ScrollReveal } from "@/components/ScrollReveal";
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

      <Link
        href="/"
        aria-label="Close"
        title="Close"
        className="linear-pill fixed top-5 right-5 z-40 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#d0d6e0] hover:text-[#f7f8f8] min-[960px]:top-7 min-[960px]:right-7"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="h-4 w-4"
        >
          <path
            d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </Link>

      <div className="page-sheet-enter relative z-10 mx-auto max-w-[600px] px-6 pt-12 pb-24 min-[960px]:py-16">
        {/* Narrative Column */}
        <main className="flex flex-col gap-10">
        {/* Intro */}
          <ScrollReveal>
          <section className="space-y-4 text-[15.5px] leading-[27px] font-medium text-[#8a8f98]">
            <h2 className="text-[22px] leading-[1.3] font-semibold tracking-[-0.02em] text-[#f7f8f8]">
              So, you want to know more about me?
              <br />
              <span className="text-[#8a8f98]">
                I guess the homepage wasn’t enough. 👀
              </span>
            </h2>
            <p>
              I’m <span className="text-[#d0d6e0]">Shubham Redkar</span>, a
              Product Designer from Mumbai, an occasional photographer, a
              regular at the gym and a full-time collector of unnecessary yet
              fascinating information.
            </p>
            <p>
              I’ve spent most of my life trying to figure out how things work.
              My career, ironically, took a little longer. 🙃
            </p>
            <div
              tabIndex={0}
              className="group relative overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011] pt-0 outline-none"
            >
              <video
                src="/about/clip.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="max-h-[340px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] group-focus:scale-[1.02]"
              />
              <div className="pointer-events-none absolute top-2.5 right-2.5 opacity-90 transition-opacity duration-200 group-hover:opacity-0 group-focus:opacity-0">
                <span className="rounded-full border border-white/15 bg-[#08090a]/80 px-2.5 py-1 font-mono text-[10.5px] text-[#f7f8f8] backdrop-blur-md">
                  <span className="hidden sm:inline">yes, put your cursor here 👀</span>
                  <span className="sm:hidden">tap for lore 👀</span>
                </span>
              </div>
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-1 justify-center opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
                <span className="rounded-full border border-[#34343a] bg-[#08090a]/90 px-3.5 py-1.5 text-[12.5px] font-medium text-[#f7f8f8] shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md">
                  still figuring it out lol xD 🙃
                </span>
              </div>
            </div>
          </section>
          </ScrollReveal>

          {/* Tilted Snapshot Cards */}
          <ScrollReveal>
          <section
            aria-label="Personal snapshots"
            className="grid grid-cols-3 gap-3 py-2 sm:gap-4"
          >
            <div className="group -rotate-3 rounded-xl border border-[#23252a] bg-[#141516] p-2 pb-3 shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0f1011]">
                <Image
                  src="/about/street-art-selfie.jpg"
                  alt="Shubham with street art"
                  fill
                  sizes="180px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#8a8f98]">
                Street walks
              </p>
            </div>

            <div className="group z-10 translate-y-1 rotate-1 rounded-xl border border-[#34343a] bg-[#191a1b] p-2 pb-3 shadow-[0_18px_36px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0f1011]">
                <Image
                  src="/about/cycling-forest.jpg"
                  alt="Cycling in Mumbai"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#d0d6e0]">
                Morning rides
              </p>
            </div>

            <div className="group rotate-3 rounded-xl border border-[#23252a] bg-[#141516] p-2 pb-3 shadow-[0_14px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#0f1011]">
                <Image
                  src="/about/church-mumbai.jpg"
                  alt="Mumbai architecture photography"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-mono text-[10.5px] text-[#8a8f98]">
                Mumbai lens
              </p>
            </div>
          </section>
          </ScrollReveal>

          {/* Early Plans & Getting Into Design */}
          <ScrollReveal>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-[#62666d] uppercase">
                Growing up · Career plans
              </p>
              <span className="font-mono text-[10.5px] text-[#8b95ff]">
                go on, poke one ↓
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {/* Card 1: Left annotation */}
              <div
                tabIndex={0}
                className="group relative cursor-pointer rounded-xl border border-[#23252a] bg-[#0f1011] p-3.5 text-center transition-colors outline-none hover:border-[#34343a] focus:border-[#34343a]"
              >
                <div className="pointer-events-none absolute -top-11 -left-3 z-20 flex -rotate-6 flex-col items-start opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus:-translate-y-0.5 group-focus:opacity-100">
                  <span className="whitespace-nowrap rounded-md border border-[#2a2d34] bg-[#141518] px-2 py-0.5 font-mono text-[10.5px] text-[#f2c94c] shadow-lg">
                    age 8: watched too many movies
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 22"
                    fill="none"
                    className="ml-6 h-4 w-7 text-[#f2c94c]"
                  >
                    <path
                      d="M3 2C12 4 22 10 29 19M29 19L22 17M29 19L28 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="text-[20px]">⚓</div>
                <p className="mt-1.5 text-[13px] font-medium text-[#d0d6e0]">
                  Join the Navy
                </p>
              </div>

              {/* Card 2: Top-center annotation */}
              <div
                tabIndex={0}
                className="group relative cursor-pointer rounded-xl border border-[#23252a] bg-[#0f1011] p-3.5 text-center transition-colors outline-none hover:border-[#34343a] focus:border-[#34343a]"
              >
                <div className="pointer-events-none absolute -top-12 left-1/2 z-20 flex -translate-x-1/2 rotate-2 flex-col items-center opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus:-translate-y-0.5 group-focus:opacity-100">
                  <span className="whitespace-nowrap rounded-md border border-[#2a2d34] bg-[#141518] px-2 py-0.5 font-mono text-[10.5px] text-[#a78bfa] shadow-lg">
                    age 14: thought I had rhythm
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 text-[#a78bfa]"
                  >
                    <path
                      d="M14 2C10 8 10 14 12 21M12 21L7 16M12 21L17 16"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="text-[20px]">🕺</div>
                <p className="mt-1.5 text-[13px] font-medium text-[#d0d6e0]">
                  Pro Dancer
                </p>
              </div>

              {/* Card 3: Right annotation */}
              <div
                tabIndex={0}
                className="group relative cursor-pointer rounded-xl border border-[#23252a] bg-[#0f1011] p-3.5 text-center transition-colors outline-none hover:border-[#34343a] focus:border-[#34343a]"
              >
                <div className="pointer-events-none absolute -top-11 -right-3 z-20 flex rotate-6 flex-col items-end opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus:-translate-y-0.5 group-focus:opacity-100">
                  <span className="whitespace-nowrap rounded-md border border-[#2a2d34] bg-[#141518] px-2 py-0.5 font-mono text-[10.5px] text-[#4cb782] shadow-lg">
                    age 17: just liked taking things apart
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 22"
                    fill="none"
                    className="mr-6 h-4 w-7 text-[#4cb782]"
                  >
                    <path
                      d="M33 2C24 4 14 10 7 19M7 19L14 17M7 19L8 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="text-[20px]">🚗</div>
                <p className="mt-1.5 text-[13px] font-medium text-[#d0d6e0]">
                  Car Mechanic
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#23252a] bg-[#111214] px-4 py-3 text-[13.5px]">
              <span className="text-[#8a8f98]">
                Did an IT degree, picked UI/UX specifically to avoid coding.
              </span>
              <span className="font-mono text-[12px] text-[#4cb782]">
                Plot twist: voluntarily coding now 😭
              </span>
            </div>
          </section>
          </ScrollReveal>

          {/* Self-taught & Tyrannix */}
          <ScrollReveal>
          <section className="space-y-4 border-t border-[#23252a] pt-8">
            <h3 className="text-[18px] font-semibold text-[#f7f8f8]">
              My first senior designer was YouTube. 📺
            </h3>
            <div className="relative grid gap-3 sm:grid-cols-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-5 right-8 left-8 hidden h-px bg-[#23252a] sm:block"
              />
              <div className="relative rounded-xl border border-[#23252a] bg-[#0f1011] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#5e6ad2]">
                    Chapter 01
                  </span>
                  <span className="text-[14px]">📺</span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#f7f8f8]">
                  YouTube University
                </p>
                <p className="mt-1 text-[13px] leading-[20px] text-[#8a8f98]">
                  Senior designer: 2x speed tutorials &amp; pure trial-and-error.
                </p>
              </div>

              <div className="relative rounded-xl border border-[#23252a] bg-[#0f1011] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#26b5ce]">
                    2021
                  </span>
                  <span className="text-[14px]">🌱</span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#f7f8f8]">
                  Ultranous · Intern
                </p>
                <p className="mt-1 text-[13px] leading-[20px] text-[#8a8f98]">
                  First real team. Confidently nodded while googling terms.
                </p>
              </div>

              <div className="relative rounded-xl border border-[#23252a] bg-[#0f1011] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#4cb782]">
                    2021 – 2026
                  </span>
                  <span className="text-[14px]">🔥</span>
                </div>
                <p className="mt-2 text-[14px] font-semibold text-[#f7f8f8]">
                  Tyrannix · Solo → Lead
                </p>
                <p className="mt-1 text-[13px] leading-[20px] text-[#8a8f98]">
                  No senior, no playbook. Survived, shipped 0–1, led 2 designers.
                </p>
              </div>
            </div>
          </section>
          </ScrollReveal>

          {/* Asking Questions */}
          <ScrollReveal>
          <section className="space-y-4 border-t border-[#23252a] pt-8">
            <div className="space-y-2">
              <h3 className="text-[18px] font-semibold text-[#f7f8f8]">
                I ask a lot of questions.
              </h3>
              <p className="text-[14.5px] leading-[24px] text-[#8a8f98]">
                You’ve probably noticed. 🧠{" "}
                <span className="text-[#d0d6e0]">
                  In another universe, I’m probably a{" "}
                  <span
                    tabIndex={0}
                    className="group relative inline-block outline-none"
                  >
                    <span className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#8b95ff]/65 bg-[#5e6ad2]/20 px-2 py-0.5 font-semibold text-white shadow-[0_0_16px_rgba(94,106,210,0.22)] transition-all duration-200 group-hover:border-[#a5adff] group-hover:bg-[#5e6ad2]/35 group-focus:border-[#a5adff] group-focus:bg-[#5e6ad2]/35">
                      <span>psychologist</span>
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a5adff] opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#a5adff]" />
                      </span>
                    </span>
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5 w-[190px] -translate-x-1/2 translate-y-1 overflow-hidden rounded-xl border border-[#2a2d34] bg-[#131417]/95 p-1.5 text-center opacity-0 shadow-[0_14px_32px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100"
                    >
                      <img
                        src="https://media.giphy.com/media/12XMGIWtrHBl5e/giphy.gif"
                        alt="Michael Scott saying No No No"
                        className="h-auto w-full rounded-lg"
                      />
                      <span className="mt-1.5 block font-mono text-[10.5px] leading-[15px] text-[#d0d6e0]">
                        when users skip the onboarding 😅
                      </span>
                    </span>
                  </span>
                </span>
                . In this one, I get paid to ask people why they clicked that
                button.
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                ["01", "Why are we building this?"],
                ["02", "Who actually needs it?"],
                ["03", "What problem are we solving?"],
                ["04", "Can we make it simpler?"],
                ["05", "What’s the smallest thing we can test?"],
              ].map(([num, q]) => (
                <div
                  key={num}
                  className="flex items-start gap-2.5 rounded-xl border border-[#23252a] bg-[#0f1011] p-3 text-[13.5px] text-[#d0d6e0]"
                >
                  <span className="font-mono text-[11px] text-[#5e6ad2]">
                    {num}
                  </span>
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </section>
          </ScrollReveal>

          {/* Life beyond the canvas */}
          <ScrollReveal>
          <section className="space-y-4 border-t border-[#23252a] pt-8">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-[#f7f8f8]">
                Life beyond the canvas.
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#23252a] bg-[#0f1011] px-2.5 py-1 font-mono text-[11px] text-[#d0d6e0]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f2c94c] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f2c94c]" />
                </span>
                <span>AFK mode</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "🏋️ Heavy lifting",
                "📸 Mumbai street photography",
                "🌌 Galaxies & human body",
                "🧠 Human psychology",
                "⚙️ How machines work",
                "🎬 Sci-fi, thrillers & anime",
                "🎧 The Weeknd · The Midnight · KK",
              ].map((hobby) => (
                <span
                  key={hobby}
                  className="rounded-full border border-[#23252a] bg-[#0f1011] px-3 py-1.5 text-[13px] text-[#d0d6e0]"
                >
                  {hobby}
                </span>
              ))}
            </div>

            {/* Personal Gallery */}
            <div className="grid grid-cols-2 gap-2.5 pt-2 sm:grid-cols-4">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011]">
                <Image
                  src="/about/raspberry-pi.jpg"
                  alt="Raspberry Pi hardware tinkering"
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011]">
                <Image
                  src="/about/desk-anime.jpg"
                  alt="Late night desk setup"
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011]">
                <Image
                  src="/about/metro-cosplay.jpg"
                  alt="Comic Con Mumbai metro ride"
                  fill
                  sizes="150px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011]">
                <Image
                  src="/about/catman.jpg"
                  alt="Catman"
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </div>
            </div>
          </section>
          </ScrollReveal>

          {/* Rabbit holes */}
          <ScrollReveal>
          <section className="space-y-4 border-t border-[#23252a] pt-8">
            <h3 className="text-[18px] font-semibold text-[#f7f8f8]">
              Currently down a few rabbit holes. 🐇
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Artificial Intelligence",
                "Creative Coding",
                "Human Psychology",
                "0–1 Product Building",
              ].map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-[#23252a] bg-[#141516] px-3 py-1.5 text-[13px] font-medium text-[#d0d6e0]"
                >
                  {topic}
                </span>
              ))}
            </div>
            <p className="text-[14.5px] leading-[25px] text-[#8a8f98]">
              Exploring what happens when one designer can research, design,
              build, and ship — and hoping to make the path easier for others
              starting without a roadmap.
            </p>
          </section>
          </ScrollReveal>

          {/* Closing CTA */}
          <ScrollReveal>
          <section className="space-y-4 border-t border-[#23252a] pt-8 text-[15.5px] leading-[27px] font-medium text-[#8a8f98]">
            <p className="text-[#d0d6e0]">Anyway, that’s enough about me.</p>
            <p>
              I’d love to hear what you’re building, what you’re curious about
              or which rabbit hole you’ve recently fallen into.
            </p>
            <p className="text-[#f7f8f8]">Let’s have a conversation.</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="linear-pill inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-[#f7f8f8]"
              >
                <MailInlineIcon className="h-3.5 w-3.5 text-[#8a8f98]" />
                <span>Email me</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="linear-pill inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
              >
                <LinkedInInlineIcon className="h-3.5 w-3.5 text-[#8a8f98]" />
                <span>LinkedIn</span>
              </a>
              <a
                href="/Shubham_Redkar_Product_Designer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="linear-pill inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
              >
                <DownloadIcon className="h-3.5 w-3.5 text-[#8a8f98]" />
                <span>Resume</span>
              </a>
            </div>

            <p className="pt-2 text-[14px] text-[#62666d]">
              P.S. I’m always open to a good movie recommendation. 🍿
            </p>
            <div className="w-[220px] overflow-hidden rounded-xl border border-[#23252a] bg-[#0f1011] p-1.5">
              <img
                src="https://media.giphy.com/media/rQ5cWOkvXfoTUZLIPh/giphy.gif"
                alt="The Office meme"
                className="h-auto w-full rounded-lg"
              />
            </div>
          </section>
          </ScrollReveal>
        </main>
      </div>
    </div>
  );
}
