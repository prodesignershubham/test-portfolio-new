export const PUPPERAZY_STUDY = {
  kicker: ["05", "pupperazy", "petcare · mobile", "20–24 weeks"],
  title: "Pupperazy",
  heroTitle: "Pupperazy — On-Demand Grooming & Home Vet Services",
  heroSummary:
    "Designing a lean MVP for an on-demand grooming and home veterinary mobile app to validate real demand while balancing user trust, operational feasibility, and speed to launch in urban India.",
  heroImage: "/projects/pupperazy/booking-slots.png",
  heroAlt: "Pupperazy service details and date/slot booking screens",
  details: [
    { label: "role", value: "Lead Product Designer" },
    { label: "platform", value: "Android & iOS" },
    { label: "duration", value: "20–24 weeks" },
    { label: "output", value: "Live in production" },
  ],
  impactMetrics: [
    {
      value: "50+",
      label: "First-week signups",
      detail: "Early traction via client network & pet events",
    },
    {
      value: "60%",
      label: "Repeat bookings",
      detail: "Within the first month post-launch",
    },
    {
      value: "90%",
      label: "On-time delivery",
      detail: "Bookings fulfilled within scheduled slots",
    },
    {
      value: "4.0 / 5",
      label: "Satisfaction rating",
      detail: "Average post-launch customer rating",
    },
  ],
  productBrief: [
    {
      num: "01",
      title: "Problem",
      body: "Urban pet owners relied on fragmented WhatsApp groups, clinics, and referrals — causing low first-time trust, unclear pricing, and unpredictable availability.",
    },
    {
      num: "02",
      title: "Build",
      body: "Designed a lean Android & iOS MVP uniting service discovery, provider time slots, multi-pet booking (max 2 pets), health tracker, and PetPoints rewards.",
    },
    {
      num: "03",
      title: "Challenges",
      body: "Balancing pet parent confidence with real-world vet and groomer scheduling constraints while keeping scope tight enough to ship in 20–24 weeks.",
    },
    {
      num: "04",
      title: "Output",
      body: "Shipped live to production with 50+ first-week signups and 60% repeat bookings, followed by post-launch usability refinements to onboarding and availability.",
    },
  ],
  introParagraphs: [
    "Pet ownership in urban India is growing rapidly, yet access to reliable grooming and home veterinary care remains fragmented. Most pet parents fall back on WhatsApp groups, physical clinics, and word-of-mouth referrals.",
    "We followed a lean, outcome-driven design process — Quick discovery → Synthesize → Prioritization → Design & Build → Launch MVP — focusing on learning quickly from real bookings rather than overbuilding a bloated V1.",
  ],
  roleParagraph:
    "I led end-to-end product design for the MVP — conducting informal interviews with pet owners, vets, and groomers, running competitive analysis, prioritizing MVP scope with engineering, and leading post-launch usability testing and iteration.",
  problemCallout: {
    prefix: "Pet parents faced",
    highlights: [
      { text: "fragmented WhatsApp & clinic bookings", highlight: true },
      { text: ", leading to " },
      { text: "low first-time trust", highlight: true },
      { text: ", " },
      { text: "uncertain provider availability", highlight: true },
      { text: ", and " },
      { text: "missing pet care history", highlight: true },
      { text: " across visits." },
    ],
  },
  journeyLabel: "Booking pet care in urban India, before Pupperazy",
  journeySteps: [
    {
      num: "01",
      title: "Ask groups & referrals",
      description:
        "Search WhatsApp groups or call local clinics hoping to find a verified groomer or home vet.",
    },
    {
      num: "02",
      title: "Negotiate availability",
      description:
        "Back-and-forth calls with uncertain slot timings, opaque pricing, and last-minute cancellations.",
    },
    {
      num: "03",
      title: "Coordinate multiple pets",
      description:
        "Groomers and vets juggle multiple pets manually without structured appointment limits.",
    },
    {
      num: "04",
      title: "Repeat without history",
      description:
        "No centralized record of vaccinations, past diagnoses, or grooming preferences for follow-ups.",
    },
  ],
  subProblems: [
    {
      title: "01. Pet owners — trust, clarity & follow-up gaps",
      body: "First-time bookings triggered hesitation due to unclear pricing, uncertain vet/groomer verification, long wait times, and no structured history of vaccinations or care routines.",
      impact:
        "High drop-off before first booking and friction when rebooking for multiple pets.",
    },
    {
      title: "02. Vets & groomers — irregular scheduling & overload",
      body: "Service providers juggled multiple pets per household without structured slot durations, availability toggles, or prior pet medical/grooming context.",
      impact:
        "Delayed appointments, operational strain, and inconsistent service quality.",
    },
  ],
  hmwQuestion:
    "How might we design a simple, trustworthy mobile booking experience that balances pet parent confidence with real-world provider scheduling constraints?",
  achieveBusiness: [
    {
      title: "Validate real demand",
      desc: "Ship a lean MVP fast enough to test paid bookings in urban India.",
    },
    {
      title: "Reduce operational cost",
      desc: "Structure slots, availability toggles, and a max-2-pets rule per visit.",
    },
    {
      title: "Drive repeat usage",
      desc: "Pair health tracking and PetPoints (1 PetPoint = ₹1) to retain pet parents.",
    },
  ],
  achieveUsers: [
    {
      title: "Transparent pricing & scope",
      desc: "Show exact deliverables, duration, and fees before booking.",
    },
    {
      title: "Fast guided booking",
      desc: "Select service, slot, pets, and address in one low-friction flow.",
    },
    {
      title: "Centralized pet records",
      desc: "Keep diagnoses, vitals, prescriptions, and follow-ups in one place.",
    },
  ],
  walkthroughs: [
    {
      number: "01",
      title: "Clear service discovery & upfront transparency",
      description:
        "The home screen separates Wellness & Care (home vet), Glow Up & Hygiene (grooming), and Emergency Care with upfront pricing, estimated duration, and earnable PetPoints.",
      flowKind: "services" as const,
      label: "What changed",
      bullets: [
        "Clear service categories with transparent ₹ pricing and 30–45 min estimates",
        "Serviceable location check during onboarding to prevent failed checkouts",
        "Dedicated emergency call banner for urgent cases",
      ],
    },
    {
      number: "02",
      title: "Guided date, slot & provider availability",
      description:
        "Users pick a date and choose from structured Morning, Noon, Evening, and Night windows—clearly surfacing expected service time and night charges before confirming.",
      flowKind: "slots" as const,
      label: "Operational alignment",
      bullets: [
        "Morning, Noon, Evening & Night slot buckets mapped to provider capacity",
        "Post-launch provider availability toggle to eliminate last-minute cancellations",
        "Clear 'What's included' & 'How it works' checklist before slot selection",
      ],
    },
    {
      number: "03",
      title: "Multi-pet selection with a max-2-pets guardrail",
      description:
        "Multi-pet households can select saved pets (e.g., Clara, Shiro, Pedro) in one tap, constrained by a 'Max 2 pets for single appointment' policy to protect provider quality and punctuality.",
      flowKind: "multipet" as const,
      label: "The result",
      bullets: [
        "Single-flow multi-pet booking without creating duplicate appointments",
        "Max 2 pets policy kept 90% of bookings delivered on schedule",
        "Quick '+ Add new pet' inline option without losing booking progress",
      ],
    },
    {
      number: "04",
      title: "Transparent summary, UPI checkout & confirmation",
      description:
        "Appointment summary breaks down taxes, platform fees, coupon discounts, and PetPoints redemption alongside a plain-language cancellation policy before UPI or card payment.",
      flowKind: "checkout" as const,
    },
    {
      number: "05",
      title: "Health tracker & PetPoints retention loop",
      description:
        "Beyond booking, pet parents access chronological medical records per pet (diagnoses, vitals, prescriptions, follow-ups) and earn/redeem PetPoints (1 PetPoint = ₹1) from bookings and care guides.",
      flowKind: "retention" as const,
    },
  ],
  decisions: [
    {
      num: "01",
      title: "Deferred subscriptions & e-commerce store",
      description:
        "Subscriptions, a pet product store, and paid courses were intentionally deferred so engineering could ship and validate the core booking loop in 20–24 weeks.",
    },
    {
      num: "02",
      title: "Enforced max 2 pets per appointment",
      description:
        "Based on post-launch user testing and provider feedback, capping appointments at 2 pets sliced booking time, protected service quality, and reduced operational cost.",
    },
  ],
  closingParagraphs: [
    "Launching the lean MVP validated real urban demand quickly — generating 50+ signups in week one, 60% repeat bookings in month one, 90% on-time delivery, and a 4.0/5 satisfaction rating.",
    "Post-launch usability testing led to targeted refinements across the onboarding flow, provider availability toggles, and the max-2-pets rule—proving that designing for operational constraints is just as critical as user needs.",
  ],
  links: {
    linktr: "https://linktr.ee/pupperazypets",
    instagram: "https://www.instagram.com/pupperazy/",
  },
};
