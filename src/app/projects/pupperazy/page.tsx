"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CaseStudyProgressDots } from "@/components/CaseStudyProgressDots";
import { ProblemStoryboard } from "@/components/ProblemStoryboard";
import { PupperazyFlowShowcase } from "@/components/PupperazyFlowShowcase";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PROFILE } from "@/data/portfolio";
import { PUPPERAZY_STUDY } from "@/data/pupperazy";

function SectionDivider() {
  return <span aria-hidden="true" className="block h-px w-full bg-[#23252a]" />;
}

export default function PupperazyCaseStudyPage() {
  const s = PUPPERAZY_STUDY;

  return (
    <div className="min-h-dvh w-full bg-[#08090a] text-[#8a8f98]">
      <SmoothScroll />
      <CaseStudyProgressDots accent="#f2994a" />
      {/* Subtle Linear top ambient sheen in Pupperazy warm amber */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% -12%, rgba(242, 153, 74, 0.085), transparent 72%)",
        }}
      />

      {/* Centered Viora-style 552px reading column */}
      <article className="relative z-10 mx-auto flex w-full max-w-[600px] flex-col gap-7 px-6 pt-8 pb-20 min-[960px]:pt-14">
        {/* Top Bar: Back pill (left on desktop) + Home avatar (right on desktop), reversed on mobile */}
        <header className="flex w-full flex-row-reverse items-center justify-between min-[960px]:flex-row">
          <Link
            href="/"
            aria-label="Back to portfolio"
            className="linear-pill flex h-9 w-9 items-center justify-center rounded-full text-[#d0d6e0] hover:text-[#f7f8f8]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M9 14L4 9l5-5" />
              <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11" />
            </svg>
          </Link>

          <Link
            href="/"
            aria-label="Shubham Redkar Home"
            className="relative h-9 w-9 overflow-hidden rounded-full border border-[#23252a] bg-[#141516] ring-1 ring-white/[0.04] transition-transform hover:scale-105 min-[960px]:h-8 min-[960px]:w-8 min-[960px]:rounded-xl"
          >
            <Image
              src={PROFILE.avatar}
              alt={PROFILE.name}
              fill
              sizes="36px"
              className="object-cover object-top grayscale hover:grayscale-0"
            />
          </Link>
        </header>

        {/* Hero Header */}
        <section id="overview" className="mt-4 flex scroll-mt-12 flex-col gap-3 min-[960px]:mt-12">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[#62666d]">
            {s.kicker.map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <span className={i === 1 ? "text-[#f2994a]" : ""}>{item}</span>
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
              className="text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#f2994a]"
            >
              Linktree ↗
            </a>
            <span className="text-[#34343a]">·</span>
            <a
              href={s.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#f2994a]"
            >
              Instagram ↗
            </a>
          </div>
        </section>

        {/* Hero Interactive Flow Walkthrough */}
        <div className="cs-breakout overflow-hidden border-y border-[#34343a] bg-[#101216] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
          <PupperazyFlowShowcase kind="hero" />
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
                <div className="font-mono text-[20px] font-semibold tracking-tight text-[#f2994a] tabular-nums">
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

        {/* 30-Second Product Brief */}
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
                <span className="font-mono text-[11px] text-[#f2994a]">
                  {item.num}. {item.title}
                </span>
                <p className="mt-1.5 text-[13.5px] leading-[21px] text-[#8a8f98]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Introduction */}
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

        <SectionDivider />

        {/* My Role */}
        <section className="flex flex-col gap-2">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            My Role
          </h2>
          <p className="text-[15px] leading-[25px] text-[#8a8f98]">
            {s.roleParagraph}
          </p>
        </section>

        <SectionDivider />

        {/* The Problem */}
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
                  <span className="font-mono text-[11px] text-[#f2994a]">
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
          <div className="rounded-xl border border-[#f2994a]/25 bg-[#0f1011] p-5">
            <span className="font-mono text-[11px] tracking-wider text-[#f2994a] uppercase">
              How might we
            </span>
            <p className="mt-1.5 text-[15.5px] leading-[25px] font-medium text-[#f7f8f8]">
              {s.hmwQuestion}
            </p>
          </div>
        </section>

        <SectionDivider />

        {/* What We Wanted to Achieve */}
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

        <SectionDivider />

        {/* The Solution (5 Visual Walkthroughs from Figma) */}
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
                <span className="mr-2 font-mono text-[13px] text-[#f2994a]">
                  {w.number}.
                </span>
                {w.title}
              </h3>
              <p className="text-[14.5px] leading-[24px] text-[#8a8f98]">
                {w.description}
              </p>

              <div className="cs-breakout overflow-hidden border-y border-[#34343a] bg-[#101216] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
                <PupperazyFlowShowcase kind={w.flowKind} />
              </div>

              {w.bullets && (
                <div className="mt-1 flex flex-col gap-1.5">
                  {w.label && (
                    <span className="font-mono text-[11px] text-[#62666d] uppercase">
                      {w.label}
                    </span>
                  )}
                  <ul className="list-disc space-y-1 pl-4 text-[14px] leading-[22px] text-[#8a8f98]">
                    {w.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </section>

        <SectionDivider />

        {/* What We Removed & Deferred */}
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

        <SectionDivider />

        {/* Closing */}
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
              href="/projects/realx"
              className="linear-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
            >
              <span>Next: RealX →</span>
            </Link>
          </div>
        </footer>
      </article>
    </div>
  );
}
