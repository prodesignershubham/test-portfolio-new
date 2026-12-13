export const ADCHECKER_STUDY = {
  kicker: ["02", "adchecker", "legaltech", "~8 months"],
  title: "AdChecker",
  heroTitle:
    "Bringing scattered ad reviews into one AI-powered workspace for legal teams",
  heroSummary:
    "AdChecker helps lawyers and compliance teams identify potential advertising risks, understand suggested changes, and review revisions using AI-assisted checks against legal requirements, platform policies, and brand guidelines.",
  heroVideo: "/projects/adchecker/overview.mp4",
  heroPoster: "/projects/adchecker/overview.webp",
  details: [
    { label: "role", value: "Product Designer" },
    { label: "team", value: "3 Designers · 2 Engineers · 2 Legal" },
    { label: "duration", value: "~8 months" },
    { label: "output", value: "Live in production" },
  ],
  projectedMetrics: [
    {
      value: "80%",
      label: "Less manual input",
      detail: "Campaign-level context reused across ads",
    },
    {
      value: "70%",
      label: "Faster review prep",
      detail: "From ad upload to first compliance report",
    },
    {
      value: "18 / 20",
      label: "Task completion",
      detail: "First-try setup & triage in 20-user study",
    },
    {
      value: "4.6 / 5",
      label: "Clarity score",
      detail: "Severity grouping & source citations",
    },
  ],
  atAGlance: [
    {
      title: "The problem",
      body: "Manual research and feedback across email and WhatsApp made advertising reviews difficult to coordinate.",
    },
    {
      title: "The approach",
      body: "We started with a single-ad MVP, then expanded it to support campaigns with multiple ads and revisions.",
    },
    {
      title: "Key decisions",
      body: "We deferred in-platform editing and removed formal approval steps to keep the scope focused on reviewing content.",
    },
  ],
  contextHeading: "An opportunity within an existing legal service",
  introParagraphs: [
    "Our company was exploring product opportunities using its existing legal technology. Discussions with a partner law firm highlighted advertising compliance reviews as a service we could support.",
    "Lawyers needed to assess content against requirements that varied by industry, region, audience, and publishing channel. AdChecker aimed to reduce the research and coordination involved in that process.",
  ],
  roleHeading: "I led product design from MVP to campaign workspace",
  roleParagraph:
    "I worked with legal stakeholders, founders, designers, and engineers to define requirements, map review flows, and develop interactive prototypes. Alongside the interface design, I prepared PRDs, user stories, and implementation handoff files.",
  problemHeading: "Each revision brought more coordination work",
  problemIntro:
    "A typical review involved sharing an ad and its context, researching applicable requirements, sending feedback, and checking the revised content. Two problems made this cycle difficult to manage.",
  problemDiagram: {
    src: "/projects/adchecker/review-desktop.jpeg",
    alt: "Existing review workflow diagram",
    caption:
      "Existing review workflow — pain points identified with legal stakeholders",
  },
  subProblems: [
    {
      title: "01. Research repeated across ads",
      body: "Lawyers manually cross-referenced requirements for each creative. Ads within the same campaign often shared relevant context, yet still required repeated research.",
    },
    {
      title: "02. Feedback became detached from revisions",
      body: "Findings sat across email threads and WhatsApp messages. When an updated ad arrived, reviewers had to reconstruct what had changed and which earlier issues still needed attention.",
    },
  ],
  hmwQuestion:
    "How might we reduce repetitive review work while helping legal teams follow findings across revisions?",
  achieveBusiness: [
    "Reduce the effort and turnaround time involved in advertising reviews.",
    "Explore a repeatable product offering built on existing legal technology.",
  ],
  achieveUsers: [
    "Reuse relevant context across related ads.",
    "Understand potential issues and the sources behind them.",
    "Check revisions without reconstructing earlier feedback.",
  ],
  solutionHeading: "From checking one ad to managing a campaign",
  solutionIntro:
    "The initial MVP focused on uploading an ad, providing context, and receiving an AI-generated compliance report. We expanded that flow to accommodate related assets, shared documents, and repeated reviews.",
  workflowDiagram: {
    src: "/projects/adchecker/workflow-desktop.jpeg",
    alt: "Focused MVP vs Connected Campaign Workflow",
    caption: "Initial focused MVP → Expanded connected campaign workflow",
  },
  walkthroughs: [
    {
      number: "01",
      title: "Keep related ads together",
      description:
        "Campaigns group ads, supporting documents, and reports in one place. Reviewers can see the status of each ad and access shared reference material without searching across separate tools.",
      video: "/projects/adchecker/campaign.mp4",
      poster: "/projects/adchecker/campaign.webp",
    },
    {
      number: "02",
      title: "Reuse context and add ad-specific details",
      description:
        "Teams enter company and campaign information once, then provide each ad’s audience, region, language, and publishing channels. The form reveals relevant fields as users progress, breaking setup into manageable steps.",
      video: "/projects/adchecker/context.mp4",
      poster: "/projects/adchecker/context.webp",
    },
    {
      number: "03",
      title: "Make findings easier to assess",
      description:
        "Reports group potential issues by severity to help reviewers prioritise their work. Each finding brings together the relevant ad content, suggested changes, and legal or policy sources so reviewers can assess the recommendation.",
      video: "/projects/adchecker/findings.mp4",
      poster: "/projects/adchecker/findings.webp",
    },
    {
      number: "04",
      title: "Compare reports across revisions",
      description:
        "Reviewers can open reports from different versions side by side to assess whether updated content addresses earlier findings and identify issues that still need attention.",
      video: "/projects/adchecker/compare.mp4",
      poster: "/projects/adchecker/compare.webp",
    },
  ],
  decisions: [
    {
      num: "01",
      title: "Deferred in-platform editing",
      description:
        "Supporting image, video, and audio editing would have substantially expanded the engineering scope. We prioritised explaining findings and suggested changes, with teams editing content externally before uploading a revised version.",
    },
    {
      num: "02",
      title: "Removed formal approval workflows",
      description:
        "Early designs included multiple approval steps. These introduced additional dependencies, so we removed them to keep the core flow focused on reviewing ads and acting on findings.",
    },
  ],
  validation: {
    heading: "How I would measure success",
    intro:
      "I completed the design and handoff before launch, so I do not have post-launch performance data. A proposed usability study with at least 20 representative participants would evaluate:",
    bullets: [
      {
        label: "Campaign setup",
        desc: "unassisted task completion, completion time, and input errors.",
      },
      {
        label: "Context reuse",
        desc: "repeated fields and time required to upload subsequent ads.",
      },
      {
        label: "Finding comprehension",
        desc: "whether reviewers can explain a flagged issue and locate its supporting source.",
      },
      {
        label: "Revision comparison",
        desc: "whether reviewers can identify unresolved findings across two reports.",
      },
    ],
    note: "This is a proposed evaluation plan, not a completed study. Assessing legal accuracy would also require expert review.",
  },
  closingHeading: "The design carried through to launch",
  closingParagraphs: [
    "Before moving to another project, I handed over design files, interactive prototypes, product requirements, user stories, and outstanding tasks. I also walked the product and engineering teams through the flows and remaining decisions.",
    "The team continued testing and refining AdChecker, then launched a version closely aligned with the design.",
  ],
};
