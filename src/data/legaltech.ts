export const LEGALTECH_STUDY = {
  kicker: ["01", "ai legal-tech", "legaltech · ai", "2026 · in progress"],
  title: "AI Legal-tech",
  heroTitle:
    "Consolidating case law research, drafting, and precedent analysis into 3 AI-powered MVP modules",
  heroSummary:
    "Collaborating with 2 lawyers, 4 designers, and 2 founders to automate document analysis and eliminate hours of manual case law research across web and mobile.",
  details: [
    { label: "role", value: "Product Designer" },
    { label: "team", value: "2 Lawyers · 4 Designers · 2 Founders" },
    { label: "scope", value: "3 AI MVP Modules" },
    { label: "status", value: "Active build (2026)" },
  ],
  projectedMetrics: [
    {
      value: "3",
      label: "AI MVP modules",
      detail: "Research, Drafting & Precedents",
    },
    {
      value: "75%",
      label: "Faster research",
      detail: "Projected drop in manual statute lookup",
    },
    {
      value: "65%",
      label: "Quicker drafting",
      detail: "Context-aware snippets & diff rewrites",
    },
    {
      value: "100%",
      label: "Source traceability",
      detail: "Linked IPC, Companies & IT Act sections",
    },
  ],
  productBrief: [
    {
      num: "01",
      title: "Problem",
      body: "Lawyers spend hours manually cross-referencing statutes, amendments, and precedents across fragmented portals while drafting and revising contracts.",
    },
    {
      num: "02",
      title: "Build",
      body: "Translated legal requirements into PRDs and user stories, defining 3 AI-powered MVP modules: AI Legal Research, Document Drafting & Diff, and Precedents Tracking.",
    },
    {
      num: "03",
      title: "Challenges",
      body: "Preventing AI hallucinations in high-stakes legal work while keeping dense statutory hierarchies, citations, and document diffs scannable.",
    },
    {
      num: "04",
      title: "Output",
      body: "Delivered end-to-end web and mobile flows, product specs, and interactive explorations ready for engineering build.",
    },
  ],
  introParagraphs: [
    "Legal teams routinely switch between bare-act PDFs, precedent databases, and word processors to validate a single clause or prepare a hearing brief.",
    "Working directly with 2 practicing lawyers, 4 designers, and 2 founders, we translated messy real-world legal workflows into structured PRDs, user stories, and 3 focused AI-powered MVP modules.",
  ],
  roleParagraph:
    "I collaborated with 2 lawyers, 4 designers, and 2 founders to define product scope, author PRDs and user stories, map open AI/architecture questions (citations, version control, context limits), and design end-to-end web and mobile UI.",
  problemCallout: {
    prefix: "Legal workflows were slowed by",
    highlights: [
      { text: "hours of manual case law research", highlight: true },
      { text: ", " },
      { text: "disconnected drafting and statute lookup", highlight: true },
      { text: ", and " },
      { text: "unstructured revision tracking", highlight: true },
      { text: " across acts, bylaws, and precedents." },
    ],
  },
  journeyLabel: "A lawyer's research & drafting loop, before the platform",
  journeySteps: [
    {
      num: "01",
      title: "Search scattered acts & gazettes",
      description:
        "Manually hunt across IPC, Companies Act, IT Act, and state bylaws for applicable sections.",
    },
    {
      num: "02",
      title: "Cross-check case precedents",
      description:
        "Scan lengthy judgments and track filing numbers, coram, and hearing updates across portals.",
    },
    {
      num: "03",
      title: "Draft & rewrite clauses",
      description:
        "Copy clauses from old contracts and manually adjust legal tone without unified context.",
    },
    {
      num: "04",
      title: "Track revisions manually",
      description:
        "Compare original vs. updated clauses by eye with high risk of missing subtle wording changes.",
    },
  ],
  subProblems: [
    {
      title: "01. High-stakes trust & citation verification",
      body: "Lawyers cannot rely on generic AI summaries without exact section numbers, act names, and traceable gazette/precedent citations.",
      impact:
        "Generic chat interfaces fail adoption unless citations, acts, and source documents sit alongside every answer.",
    },
    {
      title: "02. Fragmented drafting, snippets & revision diffs",
      body: "Drafting contracts requires pulling from personal folders, testing clause tone, and verifying what changed between versions.",
      impact:
        "Context switching between research tabs and document editors wastes hours per matter.",
    },
  ],
  hmwQuestion:
    "How might we automate document analysis and consolidate statutory research, drafting, and precedent tracking into one trustworthy AI workspace?",
  achieveBusiness: [
    {
      title: "Scope 3 shippable AI MVPs",
      desc: "Prioritize high-value legal workflows backed by PRDs and user stories.",
    },
    {
      title: "Eliminate manual research hours",
      desc: "Consolidate statutes, precedents, and drafting into one connected platform.",
    },
    {
      title: "Design for trust & accuracy",
      desc: "Pair every AI output with traceable acts, sections, and diff controls.",
    },
  ],
  achieveUsers: [
    {
      title: "Structured statutory answers",
      desc: "Get instant breakdowns across IPC, Companies Act, and IT Act with export & bookmark.",
    },
    {
      title: "Context-grounded drafting",
      desc: "Attach Files & Folders, save reusable Snippets, and compare diffs side-by-side.",
    },
    {
      title: "On-the-go precedent tracking",
      desc: "Check match scores, citations, coram, and hearing timelines from mobile.",
    },
  ],
  walkthroughs: [
    {
      number: "01",
      title: "AI Legal Research & Statutory Breakdown",
      description:
        "Lawyers query complex scenarios and receive structured breakdowns organized by Act and Section (e.g., IPC 1860, Companies Act 2013 Sec. 447, IT Act 2000)—with one-click Bookmark, Share, Export, Rewrite, and split-screen Result/Documents tabs.",
      flowKind: "research" as const,
      label: "What changed",
      bullets: [
        "Structured statutory grouping replaces wall-of-text AI responses",
        "Split-screen Result, Documents & Others tabs keep sources one click away",
        "Bookmark folders & Chat Library preserve matter-level research history",
      ],
    },
    {
      number: "02",
      title: "Context-Aware Document Drafting & Snippets",
      description:
        "Teams draft agreements grounded in attached Files & Folders, surface AI-suggested legal questions from their library, and toggle seamlessly between reusable Snippets and full Document view.",
      flowKind: "drafting" as const,
      label: "Workflow consolidation",
      bullets: [
        "Files & Folders context pills anchor drafting to real matter documents",
        "Suggested Questions prompt deeper clause checks automatically",
        "Snippets mode lets lawyers reuse vetted clauses across contracts",
      ],
    },
    {
      number: "03",
      title: "Side-by-Side Document Comparison & AI Tone Rewrite",
      description:
        "A dedicated comparison view places the Original Document on the left (red highlights) and Updated Document on the right (green highlights), with an inline AI tone-rewrite prompt and Undo/Save controls.",
      flowKind: "comparison" as const,
      label: "The result",
      bullets: [
        "Instant red/green diff clarity eliminates manual line-by-line reading",
        "Inline AI tone adjustment ('Change words tone in legal manner')",
        "Explicit Undo Changes & Save Changes guardrails prevent accidental edits",
      ],
    },
    {
      number: "04",
      title: "Mobile Precedents Research & Hearing Timeline",
      description:
        "On mobile, lawyers search precedents ranked by match score and citation count, then drill into Case Details—viewing Case Status, Filing/Registration Numbers, Coram, and a chronological hearing timeline.",
      flowKind: "precedents" as const,
    },
  ],
  decisions: [
    {
      num: "01",
      title: "Grounded AI outputs in explicit Acts & Citations",
      description:
        "Documented strict AI guardrails (hallucination mitigation, step-by-step refinement, and mandatory statutory citations) before engineering build.",
    },
    {
      num: "02",
      title: "Scoped into 3 modular MVPs instead of a monolith",
      description:
        "Breaking the platform into Research, Drafting/Comparison, and Precedents allowed parallel PRD sign-off with lawyers and faster engineering milestones.",
    },
  ],
  closingParagraphs: [
    "By working closely with 2 lawyers, 4 designers, and 2 founders, we turned ambiguous AI ambitions into 3 well-scoped MVP modules backed by PRDs, user stories, and complete web & mobile flows.",
    "Consolidating statutory lookup, context-aware drafting, side-by-side comparison, and mobile precedent tracking eliminates hours of manual research while keeping lawyers in full control of every citation and edit.",
  ],
};
