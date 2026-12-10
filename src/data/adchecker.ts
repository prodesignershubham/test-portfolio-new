export const ADCHECKER_STUDY = {
  kicker: ["02", "adchecker", "legaltech", "~8 months"],
  title: "AdChecker",
  heroTitle:
    "Bringing scattered ad reviews into one AI-powered workspace for legal teams",
  heroSummary:
    "AdChecker helps lawyers and compliance teams check advertisements against legal requirements, platform policies, and brand guidelines before publishing — cutting user input by 80% and processing time by 70%.",
  heroVideo: "/projects/adchecker/overview.mp4",
  heroPoster: "/projects/adchecker/overview.webp",
  details: [
    { label: "role", value: "Product Designer" },
    { label: "team", value: "3 Designers · 2 Engineers · 2 Legal" },
    { label: "duration", value: "~8 months" },
    { label: "output", value: "Live in production" },
  ],
  productBrief: [
    {
      num: "01",
      title: "Problem",
      body: "Ad reviews were scattered across tools, making feedback, revisions, and earlier findings difficult to track.",
    },
    {
      num: "02",
      title: "Build",
      body: "Started with a focused MVP, then expanded into a workspace for organizing campaigns, checking ads, reviewing findings, and comparing reports.",
    },
    {
      num: "03",
      title: "Challenges",
      body: "Stakeholder availability slowed feedback. We deferred in-platform editing due to technical complexity and removed formal approvals to reduce handoffs.",
    },
    {
      num: "04",
      title: "Output",
      body: "I handed over the designs and product documentation. The team continued testing and refining the product before launching a version closely aligned with this design.",
    },
  ],
  hmwQuestion:
    "How might we help legal and compliance teams review ads against relevant requirements with less manual effort, while keeping findings and revisions connected?",
  introParagraphs: [
    "Our company had existing legal technology and was exploring whether to build standalone products with it or provide it to other businesses. Discussions with a partner law firm revealed a clear opportunity to improve its advertising review service.",
    "AdChecker was created to support those compliance reviews — aiming to reduce manual research effort, turnaround time, and operational cost while keeping every revision connected.",
  ],
  roleParagraph:
    "I led product design from a focused single-ad MVP to a full campaign-based workspace — collaborating with 2 lawyers, 4 designers, and 2 founders to translate requirements into PRDs, user stories, interactive prototypes, and production-ready handoff files.",
  problemCallout: {
    prefix: "Ad reviews were",
    highlights: [
      { text: "scattered across tools", highlight: true },
      { text: ", making " },
      { text: "manual compliance research", highlight: true },
      { text: ", " },
      { text: "feedback across email and WhatsApp", highlight: true },
      { text: ", and " },
      { text: "revision tracking", highlight: true },
      { text: " difficult to manage at scale." },
    ],
  },
  journeyLabel: "A legal team's ad review, before AdChecker",
  journeySteps: [
    {
      num: "01",
      title: "Share ad & campaign details",
      description:
        "Provide the advertisement asset and its intended audience, region, and publishing channel.",
    },
    {
      num: "02",
      title: "Manual research & review",
      description:
        "Cross-reference rules that vary by industry, geography, target audience, and platform.",
    },
    {
      num: "03",
      title: "Share findings & feedback",
      description:
        "Send flagged issues and suggested changes — often scattered across email and WhatsApp.",
    },
    {
      num: "04",
      title: "Revise & resend",
      description:
        "Update the ad for another check while earlier findings are hard to match to new versions.",
    },
  ],
  problemDiagram: {
    src: "/projects/adchecker/review-desktop.jpeg",
    alt: "Existing review workflow diagram",
    caption: "Existing review workflow — pain points identified with legal stakeholders",
  },
  subProblems: [
    {
      title: "01. Manual, fragmented compliance research",
      body: "Advertising rules vary across industries, regions, target audiences, and publishing channels — forcing lawyers to cross-reference multiple policies manually for every creative.",
      impact:
        "High turnaround time per ad and repeated manual effort on every campaign.",
    },
    {
      title: "02. Disconnected feedback & revision tracking",
      body: "Comments sat across email threads and WhatsApp messages, making it difficult to match earlier findings to updated ad versions.",
      impact:
        "Teams lost context between revisions and repeated checks on already-resolved issues.",
    },
  ],
  achieveBusiness: [
    {
      title: "Faster turnaround",
      desc: "Cut user input by 80% and processing time by 70% for partner law firms.",
    },
    {
      title: "Lower review cost",
      desc: "Scale ad compliance reviews using existing legal AI technology.",
    },
    {
      title: "Productized legal tech",
      desc: "Validate a repeatable SaaS workflow beyond bespoke consulting.",
    },
  ],
  achieveUsers: [
    {
      title: "One connected workspace",
      desc: "Keep campaigns, ads, supporting docs, and reports in one place.",
    },
    {
      title: "Contextual checks",
      desc: "Tailor AI analysis by company, audience, region, language, and channel.",
    },
    {
      title: "Clear revision history",
      desc: "Compare compliance reports side-by-side across ad versions.",
    },
  ],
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
        "Campaigns bring related ads, supporting documents, and compliance reports into one place, keeping each review connected to its campaign.",
      video: "/projects/adchecker/campaign.mp4",
      poster: "/projects/adchecker/campaign.webp",
      label: "What changed",
      bullets: [
        "Dedicated campaign containers for multi-ad launches",
        "Shared brand guidelines and campaign docs attached once",
        "Unified overview of all ad statuses inside each campaign",
      ],
    },
    {
      number: "02",
      title: "Give each review the right context",
      description:
        "Using progressive disclosure, teams provide company and campaign details once, then specify each ad’s audience, region, language, and channels.",
      video: "/projects/adchecker/context.mp4",
      poster: "/projects/adchecker/context.webp",
      label: "Context inputs",
      bullets: [
        "Company & campaign-level regulatory baseline",
        "Ad-specific audience, geography, language & channel targeting",
        "Higher precision compliance checks with 80% less manual input",
      ],
    },
    {
      number: "03",
      title: "Understand what needs attention",
      description:
        "Reports group potential issues by severity. Teams can inspect each finding alongside the ad content, suggested changes, and traceable legal sources.",
      video: "/projects/adchecker/findings.mp4",
      poster: "/projects/adchecker/findings.webp",
      label: "The result",
      bullets: [
        "Severity-grouped findings (Critical, High, Moderate) for immediate triage",
        "Actionable suggested changes paired with ad preview",
        "Traceable legal & policy source citations (ASCI, Consumer Protection Act)",
      ],
    },
    {
      number: "04",
      title: "Compare reports across revisions",
      description:
        "Teams can revisit earlier findings and compare reports from different versions of an ad, keeping previous reviews available as content changes.",
      video: "/projects/adchecker/compare.mp4",
      poster: "/projects/adchecker/compare.webp",
    },
  ],
  decisions: [
    {
      num: "01",
      title: "Deferred in-platform editing",
      description:
        "Supporting video and audio editing inside AdChecker required heavy engineering. We focused on explaining suggested changes while teams edit externally and re-upload.",
    },
    {
      num: "02",
      title: "Removed formal approval workflows",
      description:
        "Early designs included multi-step approvals, but these added handoffs and dependencies to the core review process. Removing that layer kept reviews fast.",
    },
  ],
  closingParagraphs: [
    "When transitioning to another project, I handed over complete design files, interactive prototypes, PRDs, user stories, and pending tasks, and walked the engineering and product teams through the system.",
    "The launched product closely followed this design — bringing campaign organization, contextual checks, compliance reports, and revision comparison into one workspace.",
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
};
