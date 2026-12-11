export const REALX_STUDY = {
  kicker: ["06", "realx", "proptech · fintech", "20–24 weeks"],
  title: "RealX",
  heroTitle: "RealX — Fractional Property Investment Platform",
  heroSummary:
    "RealX started as an early-stage client idea to create a fractional real estate ownership platform allowing users to invest in property with lower capital while maintaining legal ownership and transparency.",
  details: [
    { label: "role", value: "Lead Product Designer" },
    { label: "platform", value: "Web App & Website" },
    { label: "duration", value: "20–24 weeks" },
    { label: "output", value: "Live in production" },
  ],
  impactMetrics: [
    {
      value: "₹9.4 Cr",
      label: "Dwarka deal",
      detail: "Fully subscribed within 45 days",
    },
    {
      value: "₹10.4 Cr",
      label: "Ayodhya land deal",
      detail: "Commercial acquisition fully funded",
    },
    {
      value: "100%",
      label: "Listings subscribed",
      detail: "Fully subscribed within weeks of launch",
    },
    {
      value: "8",
      label: "Research themes",
      detail: "Trust, Legal, Pricing & Post-Investment",
    },
  ],
  productBrief: [
    {
      num: "01",
      title: "Problem",
      body: "Real estate investing in India is capital-intensive and legally complex, leaving first-time investors reliant on offline brokers with low trust in digital platforms.",
    },
    {
      num: "02",
      title: "Build",
      body: "Designed a guided fractional ownership web platform—covering property discovery, FRAX yield & legal breakdowns, KYC setup, step-by-step checkout, and portfolio tracking.",
    },
    {
      num: "03",
      title: "Challenges",
      body: "Overcoming skepticism and fear of fraud around unfamiliar fractional ownership models by replacing financial jargon with plain-language legal transparency.",
    },
    {
      num: "04",
      title: "Output",
      body: "Launched initially to close networks and scaled to full subscription across listings—including ₹9.4 Cr (Dwarka) and ₹10.4 Cr (Ayodhya) deals.",
    },
  ],
  introParagraphs: [
    "Real estate investment in India has traditionally required large capital commitments, offline brokers, and opaque manual documentation—making it intimidating for first-time digital investors.",
    "We followed a lean, outcome-driven design process — Quick discovery → Synthesize → Prioritization → Design & Build → Launch — focusing on validating investor trust early rather than overbuilding.",
  ],
  roleParagraph:
    "I led end-to-end product design for the MVP — synthesizing secondary research on Indian real estate behavior, analyzing local and global fractional platforms, collaborating closely with engineering during build, and supporting testing and post-launch review.",
  problemCallout: {
    prefix: "First-time property investors faced",
    highlights: [
      { text: "high capital entry barriers", highlight: true },
      { text: ", " },
      { text: "confusing legal ownership structures", highlight: true },
      { text: ", " },
      { text: "low trust in digital platforms", highlight: true },
      { text: ", and " },
      { text: "fear of fraud", highlight: true },
      { text: " without visible proof." },
    ],
  },
  journeyLabel: "Investing in property, before RealX",
  journeySteps: [
    {
      num: "01",
      title: "High capital barrier",
      description:
        "Commercial and residential properties require crores in upfront capital, locking out smaller investors.",
    },
    {
      num: "02",
      title: "Rely on offline brokers",
      description:
        "Investors depend on word-of-mouth advice and fragmented broker meetings to evaluate opportunities.",
    },
    {
      num: "03",
      title: "Opaque legal & fee structures",
      description:
        "Stamp duty, registration, maintenance, and ownership rights are buried in dense legal jargon.",
    },
    {
      num: "04",
      title: "Post-purchase anxiety",
      description:
        "Manual documentation leaves investors uncertain about ongoing asset updates and legal standing.",
    },
  ],
  researchThemes: [
    {
      title: "01. Trust & Credibility",
      points: [
        "Legitimacy and fraud protection matter more than returns",
        "Visible proof builds confidence",
      ],
    },
    {
      title: "02. Awareness",
      points: [
        "Fractional ownership is poorly understood",
        "Often confused with traditional real estate or finance",
      ],
    },
    {
      title: "03. Decision-Making",
      points: [
        "Decisions are slow and reassurance-driven",
        "External validation strongly influences action",
      ],
    },
    {
      title: "04. Digital Experience",
      points: [
        "Users transact digitally, but not blindly",
        "Plain language matters most",
      ],
    },
    {
      title: "05. Pricing & Entry",
      points: [
        "Hidden costs increase drop-offs",
        "Transparent breakdowns improve trust",
      ],
    },
    {
      title: "06. Post-Investment",
      points: [
        "Users need reassurance even after investing",
        "Access to updates and documents reduces anxiety",
      ],
    },
    {
      title: "07. Legal & Ownership",
      points: [
        "Legal structures are hard to understand and intimidating",
      ],
    },
    {
      title: "08. Psychological",
      points: [
        "Physical assets feel safer than abstract investments",
      ],
    },
  ],
  hmwQuestion:
    "How might we help users understand, trust, and complete a fractional property investment while keeping the experience simple, transparent, and legally credible?",
  achieveBusiness: [
    {
      title: "Validate fractional demand",
      desc: "Prove real investors will subscribe to fractional property deals online.",
    },
    {
      title: "Earn investor trust early",
      desc: "Launch cleanly to close networks before scaling to wider public offerings.",
    },
    {
      title: "Accelerate deal closure",
      desc: "Move deals from discovery through KYC and payment without offline friction.",
    },
  ],
  achieveUsers: [
    {
      title: "Lower capital entry",
      desc: "Invest in vetted real estate via transparent FRAX units starting at ₹5,000.",
    },
    {
      title: "Plain-language clarity",
      desc: "Understand yields, risks, stamp duty, and legal rights without jargon.",
    },
    {
      title: "Post-purchase reassurance",
      desc: "Track ownership status, returns, and legal documents in one dashboard.",
    },
  ],
  walkthroughs: [
    {
      number: "01",
      title: "Discover properties with clear pricing & readiness",
      description:
        "First-time users see a clear account & KYC readiness checklist alongside curated marketplace listings showing minimum investment, funding progress, and property type.",
      flowKind: "discovery" as const,
      label: "What changed",
      bullets: [
        "Clear minimum investment and live funding progress bars on every card",
        "Guided 4-step account setup (Profile, KYC, Bank Details) visible from home",
        "Plain-language framing comparing real estate to familiar digital assets",
      ],
    },
    {
      number: "02",
      title: "Understand yields, costs & legal docs in plain language",
      description:
        "Each property page breaks down Total Cost, Rate per FRAX, Gross & Net Operating Yields, Stamp Duty, and downloadable legal documents (Floor Plan, Certificate of Incorporation, Registration).",
      flowKind: "legal" as const,
      label: "Trust transparency",
      bullets: [
        "Line-by-line fee breakdown eliminating hidden-cost drop-offs",
        "Direct access to verified legal & tenant documents before committing capital",
        "Clear distinction between under-construction and leased commercial assets",
      ],
    },
    {
      number: "03",
      title: "Structured KYC & step-by-step investment checkout",
      description:
        "Users verify PAN/KYC, choose Right to Ownership or Co-ownership, enter their amount (auto-adjusted to FRAX multiples), add a beneficiary, and review plain-language terms before transfer.",
      flowKind: "invest" as const,
      label: "The result",
      bullets: [
        "Step-by-step flow reduced cognitive load during high-stakes financial decisions",
        "Explicit beneficiary & legal mandate checkboxes reinforced ownership credibility",
        "Clear 48-hour bank transfer allotment window after confirmation",
      ],
    },
    {
      number: "04",
      title: "Post-investment ownership & portfolio reassurance",
      description:
        "After investing, users track owned properties, allotment status, payouts, and legal documents in one portfolio dashboard—reducing post-purchase anxiety.",
      flowKind: "portfolio" as const,
    },
  ],
  decisions: [
    {
      num: "01",
      title: "Closed-network launch before public scale",
      description:
        "Released initially within close networks to validate trust, KYC completion, and legal comprehension before opening offerings to the broader market.",
    },
    {
      num: "02",
      title: "Removed financial jargon in favor of guided breakdowns",
      description:
        "Replaced dense prospectus language with scannable FRAX unit math, explicit fee tables, and plain-language risk/ownership summaries.",
    },
  ],
  closingParagraphs: [
    "Property listings were fully subscribed within weeks of launch—including a Dwarka property deal fully subscribed at ₹9.4 Cr within 45 days and a commercial land acquisition in Ayodhya totaling ₹10.4 Cr.",
    "The biggest takeaway: trust is the primary design challenge in financial products, and simplifying legal and financial language directly drives investor confidence and conversion.",
  ],
  links: {
    website: "https://www.realx.in/",
    prototype:
      "https://xd.adobe.com/view/60ede7d9-9a3a-4d30-9494-ffd4629771ba-35be/",
  },
};
