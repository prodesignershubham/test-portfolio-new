"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AdCheckerVideoPlayer } from "@/components/AdCheckerVideoPlayer";
import { CaseStudyProgressDots } from "@/components/CaseStudyProgressDots";
import { ProblemStoryboard } from "@/components/ProblemStoryboard";
import { PupperazyDisplayBanner } from "@/components/PupperazyDisplayBanner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PROFILE } from "@/data/portfolio";
import { PUPPERAZY_STUDY } from "@/data/pupperazy";
import { ScrollReveal } from "@/components/ScrollReveal";

function SectionDivider() {
  return <span aria-hidden="true" className="block h-px w-full bg-[#23252a]" />;
}

export default function PupperazyCaseStudyPage() {
  const s = PUPPERAZY_STUDY;

  return (
    <div className="min-h-dvh w-full bg-[#08090a] text-[#8a8f98]">
      <SmoothScroll />
      <CaseStudyProgressDots accent="#e890ad" />
      {/* Subtle Linear top ambient sheen in Pupperazy warm amber */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% -12%, rgba(232, 144, 173, 0.085), transparent 72%)",
        }}
      />

      {/* Centered Viora-style 552px reading column */}
      <article className="relative z-10 mx-auto flex w-full max-w-[600px] flex-col gap-7 px-6 pt-8 pb-20 min-[960px]:pt-14">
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

        {/* Hero Header */}
        <ScrollReveal>
<section id="overview" className="mt-4 flex scroll-mt-12 flex-col gap-3 min-[960px]:mt-12">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[#62666d]">
            {s.kicker.map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <span className={i === 1 ? "text-[#e890ad]" : ""}>{item}</span>
              </React.Fragment>
            ))}
          </div>

          <h1 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#f7f8f8] min-[960px]:text-[30px]">
            {s.heroTitle}
          </h1>

          <p className="text-[15.5px] leading-[26px] text-[#8a8f98]">
            {s.heroSummary}
          </p>

          {/* External product links */}
          <div className="mt-1 flex flex-wrap items-center gap-3 text-[13px] font-medium">
            <a
              href={s.links.linktr}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#e890ad]"
            >
              Linktree ↗
            </a>
            <span className="text-[#34343a]">·</span>
            <a
              href={s.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#e890ad]"
            >
              Instagram ↗
            </a>
          </div>
        </section>
</ScrollReveal>

        {/* Hero Product Display Banner (directly on canvas) */}
        <div className="cs-breakout">
          <PupperazyDisplayBanner />
        </div>

        {/* 4-column Details Grid */}
        <dl className="grid grid-cols-2 gap-4 border-y border-dashed border-[#23252a] py-4 sm:grid-cols-4">
          {s.details.map((d) => (
            <div key={d.label}>
              <dt className="font-mono text-[11.5px] text-[#62666d] uppercase">
                {d.label}
              </dt>
              <dd className="mt-1 text-[13.5px] font-medium text-[#f7f8f8]">
                {d.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Quick-Glance Post-Launch Impact Metrics */}
        <ScrollReveal>
<section className="flex flex-col gap-2.5">
          <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
            Impact · Post-Launch Results
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {s.impactMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[#23252a] bg-[#0f1011] p-3.5"
              >
                <div className="font-mono text-[20px] font-semibold tracking-tight text-[#e890ad] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 text-[12.5px] font-medium text-[#f7f8f8]">
                  {m.label}
                </div>
                <div className="mt-0.5 text-[11.5px] leading-[16px] text-[#62666d]">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>
        </section>
</ScrollReveal>

        {/* 30-Second Product Brief */}
        <ScrollReveal>
<section className="flex flex-col gap-3">
          <p className="font-mono text-[11.5px] tracking-wider text-[#62666d] uppercase">
            Product Brief / 30-Sec
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {s.productBrief.map((item) => (
              <div
                key={item.num}
                className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4"
              >
                <span className="font-mono text-[11px] text-[#e890ad]">
                  {item.num}. {item.title}
                </span>
                <p className="mt-1.5 text-[13.5px] leading-[21px] text-[#8a8f98]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* Introduction */}
        <ScrollReveal>
<section id="context" className="flex scroll-mt-12 flex-col gap-3">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            Introduction
          </h2>
          {s.introParagraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-[25px] text-[#8a8f98]">
              {p}
            </p>
          ))}
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* My Role */}
        <ScrollReveal>
<section className="flex flex-col gap-2">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            My Role
          </h2>
          <p className="text-[15px] leading-[25px] text-[#8a8f98]">
            {s.roleParagraph}
          </p>
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* The Problem */}
        <ScrollReveal>
<section id="problem" className="flex scroll-mt-12 flex-col gap-5">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            The Problem
          </h2>

          <blockquote className="rounded-xl border border-[#23252a] bg-[#0f1011] p-5 text-[15.5px] leading-[26px] text-[#8a8f98] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            {s.problemCallout.prefix}{" "}
            {s.problemCallout.highlights.map((part, idx) =>
              part.highlight ? (
                <span key={idx} className="font-medium text-[#f7f8f8]">
                  {part.text}
                </span>
              ) : (
                <span key={idx}>{part.text}</span>
              )
            )}
          </blockquote>

          <ProblemStoryboard kind="pupperazy" />

          {/* Journey Steps */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11.5px] tracking-wider text-[#62666d] uppercase">
              {s.journeyLabel}
            </p>
            <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {s.journeySteps.map((step) => (
                <li
                  key={step.num}
                  className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4"
                >
                  <span className="font-mono text-[11px] text-[#e890ad]">
                    {step.num}
                  </span>
                  <h3 className="mt-1 text-[14px] font-medium text-[#f7f8f8]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[20px] text-[#8a8f98]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Research Insights (Pet Owners vs Vets & Groomers) */}
          <div className="flex flex-col gap-4 pt-1">
            {s.subProblems.map((sp) => (
              <div
                key={sp.title}
                className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4"
              >
                <h3 className="text-[14.5px] font-semibold text-[#f7f8f8]">
                  {sp.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[23px] text-[#8a8f98]">
                  {sp.body}
                </p>
                <p className="mt-2.5 border-t border-[#23252a] pt-2 text-[13px] text-[#d0d6e0]">
                  <span className="font-mono text-[11px] text-[#62666d] uppercase">
                    Impact:{" "}
                  </span>
                  {sp.impact}
                </p>
              </div>
            ))}
          </div>

          {/* How Might We Callout */}
          <div className="rounded-xl border border-[#e890ad]/25 bg-[#0f1011] p-5">
            <span className="font-mono text-[11px] tracking-wider text-[#e890ad] uppercase">
              How might we
            </span>
            <p className="mt-1.5 text-[15.5px] leading-[25px] font-medium text-[#f7f8f8]">
              {s.hmwQuestion}
            </p>
          </div>
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* What We Wanted to Achieve */}
        <ScrollReveal>
<section className="flex flex-col gap-4">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            What We Wanted to Achieve
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-mono text-[11.5px] text-[#62666d] uppercase">
                For the business
              </h3>
              <ul className="space-y-2.5">
                {s.achieveBusiness.map((item) => (
                  <li key={item.title} className="text-[14px] leading-[22px]">
                    <span className="font-medium text-[#f7f8f8]">
                      {item.title}
                    </span>
                    <span className="text-[#8a8f98]"> — {item.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="font-mono text-[11.5px] text-[#62666d] uppercase">
                For users
              </h3>
              <ul className="space-y-2.5">
                {s.achieveUsers.map((item) => (
                  <li key={item.title} className="text-[14px] leading-[22px]">
                    <span className="font-medium text-[#f7f8f8]">
                      {item.title}
                    </span>
                    <span className="text-[#8a8f98]"> — {item.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* The Solution (5 Visual Walkthroughs from Figma) */}
        <ScrollReveal>
<section id="solution" className="flex scroll-mt-12 flex-col gap-7">
          <div className="flex flex-col gap-2">
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
              The Solution
            </h2>
            <p className="text-[15px] leading-[25px] text-[#8a8f98]">
              We combined high-priority MVP features into a single guided
              booking flow—reducing decision fatigue while enforcing operational
              guardrails for vets and groomers.
            </p>
          </div>

          {s.walkthroughs.map((w) => (
            <div key={w.number} className="flex flex-col gap-3">
              <h3 className="text-[15.5px] font-semibold text-[#f7f8f8]">
                <span className="mr-2 font-mono text-[13px] text-[#e890ad]">
                  {w.number}.
                </span>
                {w.title}
              </h3>
              <p className="text-[14.5px] leading-[24px] text-[#8a8f98]">
                {w.description}
              </p>

              <div className="cs-breakout overflow-hidden border-y border-[#34343a] bg-[#101216] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
                <AdCheckerVideoPlayer
                  src={w.video}
                  title={w.title}
                  steps={w.steps}
                  accent="#e890ad"
                  panOnPlay
                />
              </div>
            </div>
          ))}
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* What We Removed & Deferred */}
        <ScrollReveal>
<section className="flex flex-col gap-3">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            Scope Cuts &amp; Guardrails
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {s.decisions.map((d) => (
              <div
                key={d.num}
                className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4"
              >
                <span className="font-mono text-[11px] text-[#62666d]">
                  {d.num}
                </span>
                <h3 className="mt-1 text-[14px] font-medium text-[#f7f8f8]">
                  {d.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[20px] text-[#8a8f98]">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* Closing */}
        <ScrollReveal>
<section id="outcome" className="flex scroll-mt-12 flex-col gap-3">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            Key Learnings &amp; Outcome ✌️
          </h2>
          {s.closingParagraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-[25px] text-[#8a8f98]">
              {p}
            </p>
          ))}
        </section>
</ScrollReveal>

        <SectionDivider />

        {/* Footer (Viora style) */}
        <footer className="flex flex-col gap-5 pt-2">
          <p className="text-[14.5px] text-[#8a8f98]">Thanks for reading.</p>
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="linear-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
            >
              <span>← Back</span>
            </Link>

            <Link
              href="/projects/ai-legal-tech"
              className="linear-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
            >
              <span>Next: AI Legal-tech →</span>
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
}
