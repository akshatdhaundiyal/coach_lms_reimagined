// Enriches prisma/dev.db with realistic students, Lecture Lens summaries/decks,
// announcements + multi-message replies, session discussions, and course posts.
// Non-destructive: preserves existing courses, sessions, tasks, and calendar events.
// Run with: .\node_modules\.bin\tsx.cmd prisma/populate-rich-data.ts

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Ensure cohort classmates exist for multi-voice discussions & replies
  const classmateSpecs = [
    {
      name: "Rohan Verma",
      email: "rohan.verma@mastersunion.org",
      enrollmentId: "MU2026-PGP-011",
      cohort: "PGP TBM 2026",
      section: "Section A",
      term: 3,
      attendancePct: 92,
      points: 198,
      fraternity: "Google",
      fraternityPoints: 18450,
      workExYears: 4.0,
      skills: "Growth Marketing, Performance Ads, SQL",
      rollNumber: "MU26A011",
    },
    {
      name: "Ananya Iyer",
      email: "ananya.iyer@mastersunion.org",
      enrollmentId: "MU2026-PGP-027",
      cohort: "PGP TBM 2026",
      section: "Section A",
      term: 3,
      attendancePct: 98,
      points: 265,
      fraternity: "McKinsey",
      fraternityPoints: 19020,
      workExYears: 3.2,
      skills: "Strategy, Financial Modelling, B2B GTM",
      rollNumber: "MU26A027",
    },
    {
      name: "Kabir Malhotra",
      email: "kabir.malhotra@mastersunion.org",
      enrollmentId: "MU2026-PGP-034",
      cohort: "PGP TBM 2026",
      section: "Section A",
      term: 3,
      attendancePct: 89,
      points: 184,
      fraternity: "Amazon",
      fraternityPoints: 17705,
      workExYears: 2.8,
      skills: "Product Design, User Research, Figma",
      rollNumber: "MU26A034",
    },
    {
      name: "Priya Nair",
      email: "priya.nair@mastersunion.org",
      enrollmentId: "MU2026-PGP-053",
      cohort: "PGP TBM 2026",
      section: "Section B",
      term: 3,
      attendancePct: 95,
      points: 230,
      fraternity: "Microsoft",
      fraternityPoints: 18120,
      workExYears: 4.5,
      skills: "AI Product Management, Python, GenAI",
      rollNumber: "MU26B053",
    },
    {
      name: "Siddharth Jain",
      email: "siddharth.jain@mastersunion.org",
      enrollmentId: "MU2026-PGP-061",
      cohort: "PGP TBM 2026",
      section: "Section A",
      term: 3,
      attendancePct: 91,
      points: 205,
      fraternity: "BCG",
      fraternityPoints: 17910,
      workExYears: 3.0,
      skills: "Market Research, Pricing, Consumer Insights",
      rollNumber: "MU26A061",
    },
    {
      name: "Meera Krishnan",
      email: "meera.krishnan@mastersunion.org",
      enrollmentId: "MU2026-PGP-074",
      cohort: "PGP TBM 2026",
      section: "Section B",
      term: 3,
      attendancePct: 97,
      points: 252,
      fraternity: "Google",
      fraternityPoints: 18450,
      workExYears: 3.8,
      skills: "B2B Sales, Enterprise GTM, RevOps",
      rollNumber: "MU26B074",
    },
  ];

  for (const s of classmateSpecs) {
    await prisma.student.upsert({
      where: { email: s.email },
      update: {},
      create: s,
    });
  }

  const allStudents = await prisma.student.findMany({ orderBy: { createdAt: "asc" } });
  const byEmail = new Map(allStudents.map((s) => [s.email, s]));
  const akshat = byEmail.get("akshat.dhaundiyal@mastersunion.org") ?? allStudents[0];
  const saffa = byEmail.get("saffa.khan@mastersunion.org") ?? allStudents[1] ?? akshat;
  const rohan = byEmail.get("rohan.verma@mastersunion.org") ?? akshat;
  const ananya = byEmail.get("ananya.iyer@mastersunion.org") ?? saffa;
  const kabir = byEmail.get("kabir.malhotra@mastersunion.org") ?? akshat;
  const priya = byEmail.get("priya.nair@mastersunion.org") ?? saffa;
  const siddharth = byEmail.get("siddharth.jain@mastersunion.org") ?? rohan;
  const meera = byEmail.get("meera.krishnan@mastersunion.org") ?? ananya;

  // Load all courses + sessions
  const courses = await prisma.course.findMany({
    include: { sessions: { orderBy: { date: "asc" } } },
  });
  const courseByCode = new Map(courses.map((c) => [c.code, c]));

  // 2. Populate Lecture Lens (transcriptSummary, deckUrl, recordingUrl) for Product Growth & other completed sessions
  const prdSessions = courseByCode.get("PRD-305")?.sessions ?? [];
  const prdLectureLens: {
    match: string;
    transcriptSummary: string;
    deckUrl: string | null;
    recordingUrl: string | null;
  }[] = [
    {
      match: "Session 1:",
      transcriptSummary:
        "Overview: Framed how early-stage startups pick a single North Star growth bet when runway is constrained to one quarter. Covered why vanity signups mislead teams, how to separate acquisition noise from repeatable value delivery, and what evidence justifies betting the company on activation vs retention. Key Takeaways: (1) Pick one bottleneck metric per stage; (2) Tie every growth bet to a falsifiable hypothesis; (3) Outclass focus: if a startup had one quarter of runway left, defend the single metric you would bet on.",
      deckUrl: "#deck-prd-305-s1",
      recordingUrl: "#recording-prd-305-s1",
    },
    {
      match: "Session 2:",
      transcriptSummary:
        "Overview: Diagnosed where users drop off before experiencing the product's core value ('Aha Moment'). Walked through time-to-value instrumentation, friction audits across onboarding steps, and separating setup work from value delivery. Key Takeaways: (1) Measure time-to-aha rather than screen completion; (2) Identify the exact behavioral threshold that correlates with Week-2 return; (3) Remove non-essential steps before adding nudges.",
      deckUrl: "#deck-prd-305-s2",
      recordingUrl: "#recording-prd-305-s2",
    },
    {
      match: "Session 3:",
      transcriptSummary:
        "Overview: Examined cohort retention curves (D1/D7/D30) to distinguish flattening curves (product-market fit signal) from decaying curves, and discussed who we want to retain vs who we should not over-index on. Key Takeaways: (1) Flattening long-term retention beats high top-of-funnel volume; (2) Segment cohorts by acquisition intent and persona; (3) Identify the primary habit lever that moves D7 retention.",
      deckUrl: "#deck-prd-305-s3",
      recordingUrl: "#recording-prd-305-s3",
    },
    {
      match: "Session 4:",
      transcriptSummary:
        "Overview: Focused on user acquisition and distribution channels, building on growth bets, conversion, and retention. Compared PhonePe's early payer-side cashback/wallet strategy with BharatPe's merchant-first single-QR disruption in a saturated market, plus Coca-Cola's retail shelf positioning. Ran the 'Channel War Game' simulation (M-Pesa Kenya 2009): allocating a constrained $1M budget across agent expansion vs agent training, rural vs urban community activation (remittance flywheel from Nairobi earners to village families), radio/paid media, and handling external shocks (fuel price spike causing agent float/downtime, network outages, and bank KYC regulatory pushback). Key Takeaways: (1) Distribution choices reshape unit LTV and CAC; (2) Solve a sharp target pain point (QR clutter / rural remittance trust); (3) Move from cash-dependent Flywheel v1 to digital-spend Flywheel v2.",
      deckUrl: "#deck-prd-305-s4",
      recordingUrl: "#recording-prd-305-s4",
    },
    {
      match: "Session 5:",
      transcriptSummary:
        "Overview: Transitioned from linear funnels to compounding growth loops—viral, content/SEO, and paid-to-LTV loops—that scale without proportional increases in marketing spend. Evaluated loop cycle time, viral factor, and decay constraints. Key Takeaways: (1) Every loop needs an input, an action, and an output that feeds the next cycle; (2) Shortening loop cycle time often beats boosting conversion by 2%; (3) Guard against spammy referral loops that erode retention.",
      deckUrl: "#deck-prd-305-s5",
      recordingUrl: "#recording-prd-305-s5",
    },
    {
      match: "Session 6:",
      transcriptSummary:
        "Pre-read brief: Pricing, packaging, and discounting discipline—how willingness-to-pay research, value metrics, and tier fences protect gross margin while expanding NRR. Prepare your Session 6 Independent Research deliverable before class.",
      deckUrl: "#deck-prd-305-s6",
      recordingUrl: null,
    },
  ];

  for (const item of prdLectureLens) {
    const sess = prdSessions.find((s) => s.title.startsWith(item.match));
    if (sess) {
      await prisma.session.update({
        where: { id: sess.id },
        data: {
          transcriptSummary: item.transcriptSummary,
          deckUrl: item.deckUrl,
          recordingUrl: item.recordingUrl,
        },
      });
    }
  }

  // Also enrich completed sessions in other active courses so Lecture Lens isn't bare elsewhere
  const otherSessionEnrichments: {
    code: string;
    match: string;
    transcriptSummary: string;
    deckUrl: string;
    recordingUrl: string;
  }[] = [
    {
      code: "DTP7306",
      match: "Session 1:",
      transcriptSummary:
        "Overview: Traced why transformer-era AI broke out of the AI winter and why foundation models now compete directly for consumer and enterprise attention. Mapped attention economics vs workflow embedding.",
      deckUrl: "#deck-dtp7306-s1",
      recordingUrl: "#recording-dtp7306-s1",
    },
    {
      code: "DTP7306",
      match: "Session 2:",
      transcriptSummary:
        "Overview: Audited where AI actually captures margin across the customer journey—lead qualification, onboarding copilot, support deflection, and expansion—versus features that only add inference cost.",
      deckUrl: "#deck-dtp7306-s2",
      recordingUrl: "#recording-dtp7306-s2",
    },
    {
      code: "DTP7306",
      match: "Session 5:",
      transcriptSummary:
        "Overview: Examined AI pricing models (seat-based vs usage/token vs outcome pricing) and why AI-native companies carry gross margin structures that look unusual by classic SaaS rules.",
      deckUrl: "#deck-dtp7306-s5",
      recordingUrl: "#recording-dtp7306-s5",
    },
    {
      code: "MAST7306",
      match: "Session 1:",
      transcriptSummary:
        "Overview: Contrasted traditional brand-led broadcast marketing with measurable, iterative digital marketing—attribution windows, CAC payback, and full-funnel experimentation.",
      deckUrl: "#deck-mast7306-s1",
      recordingUrl: "#recording-mast7306-s1",
    },
    {
      code: "SAMA7303",
      match: "Session 1:",
      transcriptSummary:
        "Overview: Framed Tesla's India market-entry research problem—sizing EV willingness-to-pay, charging infrastructure anxiety, and import duty sensitivity across metro cohorts.",
      deckUrl: "#deck-sama7303-s1",
      recordingUrl: "#recording-sama7303-s1",
    },
    {
      code: "SAMA7303",
      match: "Session 3:",
      transcriptSummary:
        "Overview: Applied ethnographic observation to Netflix India—household shared-screen behavior, regional language discovery, and mobile-only viewing rituals.",
      deckUrl: "#deck-sama7303-s3",
      recordingUrl: "#recording-sama7303-s3",
    },
    {
      code: "SAMA7304",
      match: "Session 1:",
      transcriptSummary:
        "Overview: Unpacked buyer psychology—why B2B buyers buy to reduce career/operational risk as much as to capture upside, and how urgency differs from interest.",
      deckUrl: "#deck-sama7304-s1",
      recordingUrl: "#recording-sama7304-s1",
    },
    {
      code: "SAMA7304",
      match: "Session 3:",
      transcriptSummary:
        "Overview: Analyzed objection handling as risk-protection—identifying whether a buyer pushback signals budget, internal political risk, or implementation fear.",
      deckUrl: "#deck-sama7304-s3",
      recordingUrl: "#recording-sama7304-s3",
    },
  ];

  for (const e of otherSessionEnrichments) {
    const c = courseByCode.get(e.code);
    const sess = c?.sessions.find((s) => s.title.startsWith(e.match));
    if (sess) {
      await prisma.session.update({
        where: { id: sess.id },
        data: {
          transcriptSummary: e.transcriptSummary,
          deckUrl: e.deckUrl,
          recordingUrl: e.recordingUrl,
        },
      });
    }
  }

  // 3. Announcements + Multi-Message Announcement Replies
  const existingAnnouncements = await prisma.announcement.findMany({
    include: { _count: { select: { replies: true } } },
  });
  const annByTitle = new Map(existingAnnouncements.map((a) => [a.title, a]));

  const newAnnouncements = [
    {
      title: "Product Growth – ODC Groups & Session 6 Pre-Read Released",
      body: "ODC teams for the Capstone Boardroom Growth Bet (45% weightage) are now finalized. Please review the pricing & packaging pre-read and submit your Session 6 Independent Research deliverable before 9:00 AM on Dec 8.",
      category: "ACADEMIC",
      isPinned: true,
      courseId: courseByCode.get("PRD-305")?.id ?? null,
    },
    {
      title: "Product Growth – M-Pesa Channel War Game Debrief & Notes",
      body: "Slides and the full Lecture Lens transcript for Session 4 (PhonePe vs BharatPe & M-Pesa Kenya 2009 Channel War Game) are now live under Course Sessions.",
      category: "ACADEMIC",
      isPinned: false,
      courseId: courseByCode.get("PRD-305")?.id ?? null,
    },
    {
      title: "AI In Business - 3: Exam 1 Submission Window Extended",
      body: "Students who faced portal upload timeouts on Dec 2 may submit their Exam 1 memo by Dec 7, 11:59 PM IST without late penalty. Reach out to TA if your status still shows Overdue.",
      category: "ACADEMIC",
      isPinned: false,
      courseId: courseByCode.get("DTP7306")?.id ?? null,
    },
    {
      title: "Financial Modelling - A: Session 1 Excel Template Uploaded",
      body: "Download the 3-statement starter workbook before Monday's 11:15 AM session in Unicorn 709 (CDS 7th floor). Bring laptops fully charged.",
      category: "ACADEMIC",
      isPinned: false,
      courseId: courseByCode.get("FIN-301")?.id ?? null,
    },
    {
      title: "Science Of Selling - B: Evaluative Roleplay Rubric (5% per session)",
      body: "Reminder: every session of Science Of Selling - B is evaluative and carries 5% weightage. Session 4 on Dec 8 will focus on executive product demos.",
      category: "ACADEMIC",
      isPinned: false,
      courseId: courseByCode.get("SAMA7304")?.id ?? null,
    },
    {
      title: "Product Hackathon – Coach LMS Reimagined Kickoff",
      body: "Demo day pitches start at 5:00 PM in the CDS Auditorium. Make sure your local build and database seed are frozen 30 minutes prior.",
      category: "EVENT",
      isPinned: true,
      courseId: null,
    },
    {
      title: "Razorpay – Associate Product Manager (Growth) Shortlist",
      body: "Pre-placement talk is scheduled for Dec 9 at 6:30 PM. Eligible candidates (2+ years work-ex) can upload updated 1-page resumes on the Placement tab.",
      category: "PLACEMENT",
      isPinned: false,
      courseId: null,
    },
    {
      title: "Coach Portal Maintenance Window (Dec 7, 2:00 AM – 3:00 AM IST)",
      body: "Scheduled database backup and Lecture Lens indexing will run tonight for 60 minutes. Attendance logs and submissions will not be affected.",
      category: "SYSTEM",
      isPinned: false,
      courseId: null,
    },
  ];

  for (const ann of newAnnouncements) {
    if (!annByTitle.has(ann.title)) {
      const created = await prisma.announcement.create({ data: ann });
      annByTitle.set(created.title, { ...created, _count: { replies: 0 } });
    }
  }

  // Add multi-message replies to announcements that currently have 0 replies
  const replyThreads: Record<string, { studentId: string; body: string }[]> = {
    "Product Growth – ODC Groups & Session 6 Pre-Read Released": [
      {
        studentId: akshat.id,
        body: "Can someone confirm if the Session 6 Independent Research is strictly 1 page or if we can include a pricing sensitivity appendix?",
      },
      {
        studentId: ananya.id,
        body: "Madhur mentioned in class that 1-page memo + 1 optional table/chart appendix is fine as long as the core recommendation fits on page 1.",
      },
      {
        studentId: rohan.id,
        body: "Also, where do we check our finalized ODC group pairings? Is it under Assignments or the Course Brief tab?",
      },
      {
        studentId: saffa.id,
        body: "Check the ODC sheet linked in the Course Brief — Section 1 teams are listed on Tab 2.",
      },
    ],
    "Product Growth – M-Pesa Channel War Game Debrief & Notes": [
      {
        studentId: kabir.id,
        body: "The M-Pesa flywheel breakdown at 1:36:00 in the Lecture Lens transcript is super clear — especially why rural community activation beats urban spend.",
      },
      {
        studentId: siddharth.id,
        body: "Agreed! That distinction between Flywheel v1 (cash-in/cash-out) and Flywheel v2 (merchant pay without cashing out) is gold for the capstone.",
      },
      {
        studentId: akshat.id,
        body: "I added a summary of the PhonePe vs BharatPe CAC/LTV comparison in the Course Discussions tab if anyone wants to cross-check notes.",
      },
    ],
    "Session Cancelled: Market Research (Dec 6)": [
      {
        studentId: siddharth.id,
        body: "Thanks for the heads-up! Will the Dec 8 session (Lego projective techniques) still happen at 6:45 PM as scheduled?",
      },
      {
        studentId: saffa.id,
        body: "Yes, Dec 8 stays at 6:45 PM. Only today's slot moved to Wednesday 4:00 PM in CDS-204.",
      },
      {
        studentId: kabir.id,
        body: "Does this shift the Zomato/McDonald's dataset prep deadline too?",
      },
    ],
    "Case Union 4.0 Registrations Open": [
      {
        studentId: ananya.id,
        body: "Looking for 1 teammate with strong financial modelling / deck storytelling skills for the fintech track!",
      },
      {
        studentId: meera.id,
        body: "Count me in if you still have a spot — I worked on B2B payments GTM for 3 years.",
      },
      {
        studentId: rohan.id,
        body: "DMing both of you! We have 2 folks from Section A already.",
      },
    ],
    "Product Hackathon – Coach LMS Reimagined Kickoff": [
      {
        studentId: akshat.id,
        body: "Our team is demoing the unified Lecture Lens + Session Discussion flow for Product Growth!",
      },
      {
        studentId: priya.id,
        body: "Excited to see it! Are we allowed to use live local SQLite data or does it need to be deployed?",
      },
      {
        studentId: saffa.id,
        body: "Localhost demo is totally fine as long as the database is populated and flows work end-to-end.",
      },
    ],
    "AI In Business - 3: Exam 1 Submission Window Extended": [
      {
        studentId: priya.id,
        body: "Super helpful — my PDF timed out at 11:58 PM on Dec 2. Re-uploading now.",
      },
      {
        studentId: rohan.id,
        body: "Same here, thank you!",
      },
    ],
    "Razorpay – Associate Product Manager (Growth) Shortlist": [
      {
        studentId: akshat.id,
        body: "Does the 2+ years work-ex cutoff include internship/startup founder experience?",
      },
      {
        studentId: ananya.id,
        body: "Usually Placement cell counts full-time post-grad roles, but worth dropping a quick ticket on Help & Support to confirm.",
      },
    ],
  };

  for (const [title, replies] of Object.entries(replyThreads)) {
    const ann = annByTitle.get(title);
    if (!ann) continue;
    const existingCount = await prisma.announcementReply.count({
      where: { announcementId: ann.id },
    });
    if (existingCount === 0) {
      await prisma.announcementReply.createMany({
        data: replies.map((r) => ({
          announcementId: ann.id,
          studentId: r.studentId,
          body: r.body,
        })),
      });
    }
  }

  // 4. Session Discussions (only seed if currently 0)
  const existingDiscussions = await prisma.sessionDiscussion.count();
  if (existingDiscussions === 0) {
    const findSess = (code: string, prefix: string) =>
      courseByCode.get(code)?.sessions.find((s) => s.title.startsWith(prefix));

    const discussionSeed: {
      courseCode: string;
      sessionPrefix: string;
      studentId: string;
      question: string;
      visibility: "CLASS_BOARD" | "FACULTY_ONLY";
      isAnonymous: boolean;
      status: "OPEN" | "ANSWERED";
      answer?: string;
      answeredBy?: string;
      upvotes: number;
    }[] = [
      // Product Growth (PRD-305)
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 4:",
        studentId: akshat.id,
        question:
          "In the PhonePe vs BharatPe comparison, why didn't PhonePe just copy BharatPe's merchant-first QR aggregation earlier instead of spending heavily on consumer cashback?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Because PhonePe's core thesis in 2016–17 was building consumer digital-payment habit before UPI ubiquity. Switching to a feet-on-street merchant ops org requires a completely different DNA, hierarchy, and unit-economics model—BharatPe exploited that blind spot when the payer market saturated.",
        answeredBy: "Mr. Bhanu Potta",
        upvotes: 16,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 4:",
        studentId: ananya.id,
        question:
          "During the M-Pesa Kenya 2009 Channel War Game, how should we model the trade-off between agent expansion vs agent training when trust is the primary bottleneck?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "If an untrained agent fails a cash-out or runs out of float, you don't just lose one transaction—you break trust for the entire village. Expand agents only as fast as you can guarantee liquidity and basic onboarding SOPs.",
        answeredBy: "Mr. Bhanu Potta",
        upvotes: 14,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 4:",
        studentId: siddharth.id,
        question:
          "Why did rural community activation beat urban community activation in the M-Pesa simulation even though Nairobi had higher population density?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Urban earners in Nairobi already had strong pull to send money home—their adoption was largely organic once they saw the bus-driver risk. The flywheel broke on the receiving end in the village, where families didn't know how to use a wallet or spend digitally without cashing out.",
        answeredBy: "Mr. Madhur Mittal (TA)",
        upvotes: 11,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 4:",
        studentId: kabir.id,
        question:
          "For the fuel-price shock in Month 2, is subsidizing agent travel better or nudging merchant-pay (Flywheel v2) faster?",
        visibility: "CLASS_BOARD",
        isAnonymous: true,
        status: "OPEN",
        upvotes: 7,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 1:",
        studentId: rohan.id,
        question:
          "When a startup has only one quarter of runway left, how do we decide between fixing an activation drop-off vs doubling down on the one acquisition channel that already works?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Never pour acquisition spend into a leaky bucket. If activated users retain, fix activation first because it multiplies every existing acquisition dollar within the 90-day window.",
        answeredBy: "Mr. Bhanu Potta",
        upvotes: 12,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 2:",
        studentId: saffa.id,
        question:
          "How do we distinguish a true 'Aha Moment' correlation from selection bias (power users who would have retained anyway)?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Run a holdout nudge experiment on mid-intent users. If artificially helping them reach the candidate Aha action lifts D7/D30 retention relative to control, it's causal rather than pure selection.",
        answeredBy: "Mr. Bhanu Potta",
        upvotes: 15,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 3:",
        studentId: priya.id,
        question:
          "What minimum cohort size do we need before trusting a flattening D30 retention curve?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "OPEN",
        upvotes: 6,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 5:",
        studentId: akshat.id,
        question:
          "In a B2B SaaS product, can a user-generated template loop work without an explicit referral incentive?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Yes—think Notion or Figma. Sharing a live artifact with an external collaborator naturally exposes the recipient to the product's core value without paying any referral bounty.",
        answeredBy: "Mr. Bhanu Potta",
        upvotes: 9,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 6:",
        studentId: meera.id,
        question:
          "For Session 6 Independent Research, should we pick a consumer subscription app or a B2B SaaS tool for the packaging & discounting audit?",
        visibility: "FACULTY_ONLY",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Either works well—choose one where public pricing tiers are visible so you can critique the value metric and discounting guardrails concretely.",
        answeredBy: "Mr. Madhur Mittal (TA)",
        upvotes: 4,
      },

      // AI In Business - 3 (DTP7306)
      {
        courseCode: "DTP7306",
        sessionPrefix: "Session 1:",
        studentId: priya.id,
        question:
          "Why does competing for attention change the moat of vertical AI tools compared to classic SaaS?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "When foundation models commoditize intelligence, switching costs come from proprietary workflow state, evals, and distribution—not the model weights themselves.",
        answeredBy: "Mr. Ashwin Prasad",
        upvotes: 10,
      },
      {
        courseCode: "DTP7306",
        sessionPrefix: "Session 2:",
        studentId: akshat.id,
        question:
          "In B2B support deflection, how do teams price AI agents when resolution rates vary wildly across ticket categories?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "OPEN",
        upvotes: 8,
      },
      {
        courseCode: "DTP7306",
        sessionPrefix: "Session 5:",
        studentId: ananya.id,
        question:
          "Could you share the unit-economics breakdown comparing seat-based vs per-resolution pricing from today's slides?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Uploaded to the Session 5 deck—check slide 14 for the gross-margin sensitivity table at 30%, 60%, and 85% automation.",
        answeredBy: "Mr. Ashwin Prasad",
        upvotes: 13,
      },

      // Market Research (SAMA7303)
      {
        courseCode: "SAMA7303",
        sessionPrefix: "Session 1:",
        studentId: siddharth.id,
        question:
          "For Tesla's India entry case, should charging-network anxiety be treated as a product attribute in conjoint or a market-sizing filter?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Treat baseline home-charging feasibility as a segmentation filter first, then test public-network density as a conjoint attribute.",
        answeredBy: "Course Faculty",
        upvotes: 9,
      },
      {
        courseCode: "SAMA7303",
        sessionPrefix: "Session 3:",
        studentId: kabir.id,
        question:
          "How do we avoid observer bias when conducting in-home ethnography for Netflix viewing habits?",
        visibility: "CLASS_BOARD",
        isAnonymous: true,
        status: "OPEN",
        upvotes: 5,
      },

      // Science Of Selling - B (SAMA7304)
      {
        courseCode: "SAMA7304",
        sessionPrefix: "Session 1:",
        studentId: meera.id,
        question:
          "When a champion loves the product but the CFO blocks budget, is that a value-prop failure or a risk-framing failure?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Almost always risk-framing and payback-horizon mismatch. CFOs buy downside protection and measurable payback within 2 quarters.",
        answeredBy: "Mr. Rishabh Ladha",
        upvotes: 12,
      },
      {
        courseCode: "SAMA7304",
        sessionPrefix: "Session 3:",
        studentId: rohan.id,
        question:
          "How will the 5% session weightage be graded for Session 4's executive demo roleplay?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "OPEN",
        upvotes: 11,
      },

      // Digital Marketing (MAST7306)
      {
        courseCode: "MAST7306",
        sessionPrefix: "Session 1:",
        studentId: rohan.id,
        question:
          "For Group Assignment 1 (due Dec 8), do we need to include simulated ROAS numbers or real benchmark CPM/CPC ranges?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Use real industry benchmark CPM/CPC ranges for your category and clearly state your conversion-rate assumptions.",
        answeredBy: "Miss. Aparna Lal",
        upvotes: 8,
      },

      // Financial Modelling (FIN-301) & HRM (HRM-304)
      {
        courseCode: "FIN-301",
        sessionPrefix: "Session 1:",
        studentId: ananya.id,
        question:
          "Should we use circularity switches for debt interest in the one-page model or keep beginning-balance interest for Session 1?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "OPEN",
        upvotes: 6,
      },
      {
        courseCode: "HRM-304",
        sessionPrefix: "Session 1:",
        studentId: saffa.id,
        question:
          "Does the 30% Class Participation weightage include pre-read cold calls on Dec 7?",
        visibility: "CLASS_BOARD",
        isAnonymous: false,
        status: "ANSWERED",
        answer:
          "Yes—both structured case contributions in class and brief reflections count toward the 30% CP.",
        answeredBy: "Prof. Tathagata Bhowmik",
        upvotes: 10,
      },
    ];

    for (const d of discussionSeed) {
      const sess = findSess(d.courseCode, d.sessionPrefix);
      if (!sess) continue;
      await prisma.sessionDiscussion.create({
        data: {
          sessionId: sess.id,
          studentId: d.studentId,
          question: d.question,
          visibility: d.visibility,
          isAnonymous: d.isAnonymous,
          status: d.status,
          answer: d.answer ?? null,
          answeredBy: d.answeredBy ?? null,
          upvotes: d.upvotes,
        },
      });
    }
  }

  // 5. Course Posts (Course Discussions / Forum) — only seed if currently 0
  const existingPosts = await prisma.coursePost.count();
  if (existingPosts === 0) {
    const findSessId = (code: string, prefix: string) =>
      courseByCode.get(code)?.sessions.find((s) => s.title.startsWith(prefix))?.id ?? null;

    const postSeed: {
      courseCode: string;
      sessionPrefix?: string;
      studentId: string;
      title: string;
      body: string;
      flair: "SESSION" | "DOUBT" | "RESOURCE" | "EXAM_PREP" | "GENERAL";
      isAnonymous?: boolean;
      isPinned?: boolean;
      upvotes: number;
    }[] = [
      // Product Growth (PRD-305)
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 4:",
        studentId: akshat.id,
        title: "Session 4 Notes: PhonePe vs BharatPe + M-Pesa Kenya 2009 Channel War Game",
        body: "Compiled the full framework from Bhanu's Session 4:\n1. PhonePe (2016): B2C payer pull via cashback/wallets -> lower switching cost, higher CAC.\n2. BharatPe (late entrant): B2P merchant-first, unified QR clutter, feet-on-street ops, higher unit LTV.\n3. M-Pesa Kenya 2009 ($1M budget): Nairobi earners already had remittance intent; rural community activation unlocked the village-side spend flywheel (Flywheel v1 cash -> Flywheel v2 digital spend).\n4. External shocks: fuel spike -> agent float downtime; network outage -> community/barter comms playbook; bank KYC pressure -> partner banks as cash-out points.",
        flair: "SESSION",
        isPinned: true,
        upvotes: 24,
      },
      {
        courseCode: "PRD-305",
        studentId: saffa.id,
        title: "Capstone Boardroom Growth Bet (45% ODC) – Template & Rubric Checklist",
        body: "Sharing the checklist we put together for the Dec 10 ODC deliverable:\n- Clear 90-day growth goal & why this stage\n- Activation / Aha-moment instrumentation\n- Retention cohort proof (flattening curve)\n- Constrained-budget acquisition bet + 1 compounding loop\n- Pricing/packaging guardrails & 3 prioritized experiments",
        flair: "EXAM_PREP",
        isPinned: true,
        upvotes: 19,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 5:",
        studentId: rohan.id,
        title: "Great breakdown of Reforge Growth Loops vs Funnels (Pre-read companion)",
        body: "For anyone prepping for Session 6 and the capstone, remember the key distinction Bhanu stressed: funnels optimize linear conversion, while loops compound output back into input (e.g., UGC -> SEO -> signups -> UGC).",
        flair: "RESOURCE",
        upvotes: 12,
      },
      {
        courseCode: "PRD-305",
        sessionPrefix: "Session 6:",
        studentId: ananya.id,
        title: "Doubt: What counts as 'must never be discounted' in SaaS packaging?",
        body: "In Session 6 prep, when we say 'what must never be discounted', are we talking about core usage-metric floors, onboarding/implementation fees, or enterprise security add-ons?",
        flair: "DOUBT",
        upvotes: 8,
      },
      {
        courseCode: "PRD-305",
        studentId: kabir.id,
        title: "Looking to swap feedback on Session 6 Independent Research drafts",
        body: "I'm auditing Notion's Plus vs Business packaging and AI add-on pricing. Happy to trade a 10-minute peer review tonight!",
        flair: "GENERAL",
        upvotes: 6,
      },

      // AI In Business - 3 (DTP7306)
      {
        courseCode: "DTP7306",
        sessionPrefix: "Session 5:",
        studentId: priya.id,
        title: "AI Pricing & Gross Margin Cheat Sheet (Seats vs Tokens vs Outcomes)",
        body: "Summarized the 3 pricing archetypes from Session 5:\n- Seat-based: predictable ARR, vulnerable to seat compression.\n- Usage/token: aligns with COGS, creates buyer unpredictability.\n- Outcome-based (e.g., per resolved ticket): highest alignment, hardest attribution.",
        flair: "RESOURCE",
        isPinned: true,
        upvotes: 17,
      },
      {
        courseCode: "DTP7306",
        studentId: akshat.id,
        title: "Exam 1 Reflection: Where AI Actually Makes Money in the Customer Journey",
        body: "Key takeaway from grading/debrief: revenue-generating or cost-eliminating workflows (outbound enrichment, L1 support resolution, contract review) win budgets way faster than generic 'AI summarize' buttons.",
        flair: "EXAM_PREP",
        upvotes: 11,
      },
      {
        courseCode: "DTP7306",
        sessionPrefix: "Session 6:",
        studentId: rohan.id,
        title: "Prep for Dec 8: Which sectors are we covering in Session 6?",
        body: "Title says 'Why Does AI Land Differently In Every Sector'—anyone know if there's a specific healthcare or fintech case pre-read?",
        flair: "DOUBT",
        upvotes: 5,
      },

      // Market Research (SAMA7303)
      {
        courseCode: "SAMA7303",
        sessionPrefix: "Session 3:",
        studentId: siddharth.id,
        title: "Netflix India Ethnography Notes + Qualitative Coding Guide",
        body: "Quick reminder before Session 4 (Lego projective techniques): keep observation logs separate from interpretation when coding qualitative transcripts.",
        flair: "SESSION",
        isPinned: true,
        upvotes: 14,
      },
      {
        courseCode: "SAMA7303",
        studentId: kabir.id,
        title: "SPSS / R / Python for Factor & Cluster Analysis (Sessions 7–8)?",
        body: "Do we have a preference on tooling for the McDonald's Chi-Square/Factor Analysis and Coca-Cola Cluster Analysis sessions later this month?",
        flair: "DOUBT",
        upvotes: 9,
      },

      // Science Of Selling - B (SAMA7304)
      {
        courseCode: "SAMA7304",
        sessionPrefix: "Session 4:",
        studentId: meera.id,
        title: "Session 4 Prep: Demoing to a Senior Buyer Who Has to Defend the Decision",
        body: "Remember Rishabh's rule from Session 2 & 3: don't feature-dump. Lead with the risk they are protecting against, quantify the status-quo cost, and give them the 2-slide internal business case they can forward to their VP.",
        flair: "EXAM_PREP",
        isPinned: true,
        upvotes: 16,
      },
      {
        courseCode: "SAMA7304",
        studentId: ananya.id,
        title: "Looking for a roleplay practice partner for Dec 8 (15 mins)",
        body: "Anyone free after Financial Modelling on Monday to run through a 5-minute executive demo pitch?",
        flair: "GENERAL",
        upvotes: 4,
      },

      // Digital Marketing (MAST7306)
      {
        courseCode: "MAST7306",
        sessionPrefix: "Session 1:",
        studentId: rohan.id,
        title: "Group Assignment 1 (Due Dec 8): Funnel Metrics & Attribution Checklist",
        body: "Make sure your deck clearly separates view-through vs click-through conversions and includes blended CAC vs paid CAC.",
        flair: "EXAM_PREP",
        upvotes: 10,
      },

      // Financial Modelling (FIN-301) & Macroeconomics (ECO-302) & HRM (HRM-304)
      {
        courseCode: "FIN-301",
        sessionPrefix: "Session 1:",
        studentId: ananya.id,
        title: "Excel Shortcuts & Formatting Standards for 3-Statement Models",
        body: "Blue = hardcoded inputs, Black = same-sheet formulas, Green = cross-sheet links. Keeping this clean from Day 1 saves tons of time in Session 9's 4-minute defense.",
        flair: "RESOURCE",
        isPinned: true,
        upvotes: 18,
      },
      {
        courseCode: "ECO-302",
        studentId: siddharth.id,
        title: "RBI Monetary Policy & Inflation Readings before Dec 11 Session 1",
        body: "Garima Ma'am's Session 1 starts Dec 11—recommended skimming the latest RBI MPC minutes so the GDP vs inflation discussion is sharper.",
        flair: "RESOURCE",
        upvotes: 7,
      },
      {
        courseCode: "HRM-304",
        sessionPrefix: "Session 1:",
        studentId: saffa.id,
        title: "Session 1 Prep: Hiring for Strategy & Retention Levers (Dec 7)",
        body: "Reminder that HRM-B starts tomorrow (Dec 7, 2:15 PM, Unicorn 709) and Class Participation carries 30% weightage.",
        flair: "SESSION",
        upvotes: 9,
      },
    ];

    for (const p of postSeed) {
      const course = courseByCode.get(p.courseCode);
      if (!course) continue;
      const sessionId = p.sessionPrefix ? findSessId(p.courseCode, p.sessionPrefix) : null;
      await prisma.coursePost.create({
        data: {
          courseId: course.id,
          studentId: p.studentId,
          sessionId,
          title: p.title,
          body: p.body,
          flair: p.flair,
          isAnonymous: Boolean(p.isAnonymous),
          isPinned: Boolean(p.isPinned),
          upvotes: p.upvotes,
        },
      });
    }
  }

  // 6. Add 2 more realistic JobPostings if <= 3
  const jobCount = await prisma.jobPosting.count();
  if (jobCount <= 3) {
    await prisma.jobPosting.createMany({
      data: [
        {
          company: "Razorpay",
          role: "Associate Product Manager – Growth",
          domain: "Product",
          minExperienceYears: 2,
          location: "Bengaluru",
          ctc: "26–32 LPA",
          deadline: new Date("2026-12-15T23:59:00+05:30"),
          isActive: true,
        },
        {
          company: "Swiggy",
          role: "Product Analyst – Retention & Lifecycle",
          domain: "Analytics",
          minExperienceYears: 1.5,
          location: "Bengaluru",
          ctc: "20–24 LPA",
          deadline: new Date("2026-12-18T23:59:00+05:30"),
          isActive: true,
        },
        {
          company: "Meesho",
          role: "Growth Strategy Manager",
          domain: "Growth",
          minExperienceYears: 3,
          location: "Bengaluru",
          ctc: "28–34 LPA",
          deadline: new Date("2026-12-20T23:59:00+05:30"),
          isActive: true,
        },
      ],
    });
  }

  const finalCounts = {
    students: await prisma.student.count(),
    courses: await prisma.course.count(),
    sessions: await prisma.session.count(),
    sessionsWithLensSummary: await prisma.session.count({ where: { NOT: { transcriptSummary: null } } }),
    sessionDiscussions: await prisma.sessionDiscussion.count(),
    coursePosts: await prisma.coursePost.count(),
    tasks: await prisma.task.count(),
    announcements: await prisma.announcement.count(),
    announcementReplies: await prisma.announcementReply.count(),
    jobPostings: await prisma.jobPosting.count(),
  };
  console.log("POPULATE_COMPLETE:", JSON.stringify(finalCounts, null, 2));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
