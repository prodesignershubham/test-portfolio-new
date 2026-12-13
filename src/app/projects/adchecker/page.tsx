"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { AdCheckerVideoPlayer } from "@/components/AdCheckerVideoPlayer";
import { CaseStudyProgressDots } from "@/components/CaseStudyProgressDots";
import { ProblemStoryboard } from "@/components/ProblemStoryboard";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ADCHECKER_STUDY } from "@/data/adchecker";
import { PROFILE } from "@/data/portfolio";

function SectionDivider() {
  return <span aria-hidden="true" className="block h-px w-full bg-[#23252a]" />;
}

export default function AdCheckerCaseStudyPage() {
  const s = ADCHECKER_STUDY;
  const [nextToast, setNextToast] = useState(false);

  return (
    <div className="min-h-dvh w-full bg-[#08090a] text-[#8a8f98]">
      <SmoothScroll />
      <CaseStudyProgressDots accent="#4cb782" />

      {/* Subtle Linear top ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% -12%, rgba(76, 183, 130, 0.08), transparent 72%)",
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

        {/* HERO */}
        <section
          id="overview"
          className="mt-4 flex scroll-mt-12 flex-col gap-3 min-[960px]:mt-12"
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-[#62666d]">
            {s.kicker.map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <span className={i === 1 ? "text-[#4cb782]" : ""}>{item}</span>
              </React.Fragment>
            ))}
          </div>

          <h1 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#f7f8f8] min-[960px]:text-[30px]">
            {s.heroTitle}
          </h1>

          <p className="text-[15.5px] leading-[26px] text-[#8a8f98]">
            {s.heroSummary}
          </p>
        </section>

        {/* Hero Video Media */}
        <div className="cs-breakout overflow-hidden border-y border-[#34343a] bg-[#101216] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
          <AdCheckerVideoPlayer
            src={s.heroVideo}
            poster={s.heroPoster}
            title={s.heroTitle}
            steps={[
              "1. Campaign Workspace",
              "2. Context Setup",
              "3. Compliance Findings",
              "4. Revision Diff",
            ]}
          />
        </div>

        {/* PROJECT METADATA */}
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

        {/* Projected Impact (20-participant usability study) */}
        <section className="flex flex-col gap-2.5">
          <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
            Projected Impact · 20-Participant Usability Benchmark
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {s.projectedMetrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[#23252a] bg-[#0f1011] p-3.5"
              >
                <div className="font-mono text-[20px] font-semibold tracking-tight text-[#4cb782] tabular-nums">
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

        {/* PROJECT AT A GLANCE */}
        <section className="flex flex-col gap-3">
          <p className="font-mono text-[11.5px] tracking-wider text-[#62666d] uppercase">
            Project at a glance
          </p>
          <div className="grid grid-cols-1 gap-3">
            {s.atAGlance.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#23252a] bg-[#0f1011] p-4"
              >
                <span className="font-mono text-[11px] text-[#4cb782]">
                  {item.title}
                </span>
                <p className="mt-1.5 text-[13.5px] leading-[21px] text-[#8a8f98]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* CONTEXT */}
        <section id="context" className="flex scroll-mt-12 flex-col gap-3">
          <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
            Context
          </p>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            {s.contextHeading}
          </h2>
          {s.introParagraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-[25px] text-[#8a8f98]">
              {p}
            </p>
          ))}
        </section>

        <SectionDivider />

        {/* MY ROLE */}
        <section className="flex flex-col gap-2">
          <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
            My role
          </p>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            {s.roleHeading}
          </h2>
          <p className="text-[15px] leading-[25px] text-[#8a8f98]">
            {s.roleParagraph}
          </p>
        </section>

        <SectionDivider />

        {/* THE PROBLEM */}
        <section id="problem" className="flex scroll-mt-12 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
              The problem
            </p>
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
              {s.problemHeading}
            </h2>
            <p className="text-[15px] leading-[25px] text-[#8a8f98]">
              {s.problemIntro}
            </p>
          </div>

          <ProblemStoryboard kind="adchecker" />

          {/* Workflow Diagram */}
          <figure className="cs-breakout flex flex-col gap-2">
            <div className="overflow-hidden border-y border-[#34343a] bg-[#101216] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
              <Image
                src={s.problemDiagram.src}
                alt={s.problemDiagram.alt}
                width={1600}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="px-6 font-mono text-[11.5px] text-[#62666d] min-[960px]:px-0">
              {s.problemDiagram.caption}
            </figcaption>
          </figure>

          {/* Numbered Sub-problems */}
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
              </div>
            ))}
          </div>

          {/* DESIGN CHALLENGE */}
          <div className="rounded-xl border border-[#4cb782]/25 bg-[#0f1011] p-5">
            <span className="font-mono text-[11px] tracking-wider text-[#4cb782] uppercase">
              Design challenge
            </span>
            <p className="mt-1.5 text-[15.5px] leading-[25px] font-medium text-[#f7f8f8]">
              {s.hmwQuestion}
            </p>
          </div>
        </section>

        <SectionDivider />

        {/* GOALS */}
        <section className="flex flex-col gap-4">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            Goals
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2.5">
              <h3 className="font-mono text-[11.5px] text-[#62666d] uppercase">
                For the business
              </h3>
              <ul className="list-disc space-y-2 pl-4 text-[14px] leading-[22px] text-[#8a8f98]">
                {s.achieveBusiness.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="font-mono text-[11.5px] text-[#62666d] uppercase">
                For users
              </h3>
              <ul className="list-disc space-y-2 pl-4 text-[14px] leading-[22px] text-[#8a8f98]">
                {s.achieveUsers.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* THE SOLUTION */}
        <section id="solution" className="flex scroll-mt-12 flex-col gap-7">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
              The solution
            </p>
            <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
              {s.solutionHeading}
            </h2>
            <p className="text-[15px] leading-[25px] text-[#8a8f98]">
              {s.solutionIntro}
            </p>
          </div>

          <figure className="cs-breakout flex flex-col gap-2">
            <div className="overflow-hidden border-y border-[#34343a] bg-[#101216] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
              <Image
                src={s.workflowDiagram.src}
                alt={s.workflowDiagram.alt}
                width={1600}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
            <figcaption className="px-6 font-mono text-[11.5px] text-[#62666d] min-[960px]:px-0">
              {s.workflowDiagram.caption}
            </figcaption>
          </figure>

          {s.walkthroughs.map((w) => (
            <div key={w.number} className="flex flex-col gap-3">
              <h3 className="text-[15.5px] font-semibold text-[#f7f8f8]">
                <span className="mr-2 font-mono text-[13px] text-[#4cb782]">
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
                  poster={w.poster}
                  title={w.title}
                  steps={[
                    `${w.number}. Overview`,
                    "Key Interaction",
                    "Review Output",
                  ]}
                />
              </div>
            </div>
          ))}
        </section>

        <SectionDivider />

        {/* SCOPE DECISIONS */}
        <section className="flex flex-col gap-3">
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            Scope decisions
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

        {/* HANDOFF & OUTCOME */}
        <section id="outcome" className="flex scroll-mt-12 flex-col gap-3">
          <p className="font-mono text-[11px] tracking-wider text-[#62666d] uppercase">
            Handoff &amp; outcome
          </p>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
            {s.closingHeading}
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

            <button
              type="button"
              onClick={() => {
                setNextToast(true);
                setTimeout(() => setNextToast(false), 2600);
              }}
              className="linear-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#d0d6e0] hover:text-[#f7f8f8]"
            >
              <span>Next: Design System →</span>
            </button>
          </div>
        </footer>
      </article>

      {nextToast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 z-50 flex items-center gap-2.5 rounded-full border border-[#34343a] bg-[#141516]/95 px-4 py-2 text-[13px] shadow-[0_16px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#a78bfa] shadow-[0_0_8px_#a78bfa]" />
          <span className="font-medium text-[#f7f8f8]">Design System</span>
          <span className="text-[#62666d]">·</span>
          <span className="text-[#8a8f98]">Case study coming next</span>
        </div>
      )}
    </div>
  );
}
