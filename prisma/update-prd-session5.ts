import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const prd = await prisma.course.findUnique({
    where: { code: "PRD-305" },
    include: { sessions: { orderBy: { date: "asc" } } },
  });
  if (!prd) throw new Error("PRD-305 not found");

  const s2 = prd.sessions.find((s) => s.title.startsWith("Session 2:"));
  const s3 = prd.sessions.find((s) => s.title.startsWith("Session 3:"));
  const s4 = prd.sessions.find((s) => s.title.startsWith("Session 4:"));
  const s5 = prd.sessions.find((s) => s.title.startsWith("Session 5:"));

  if (s2) {
    await prisma.session.update({
      where: { id: s2.id },
      data: { room: "706 SERIES A" },
    });
  }
  if (s3) {
    await prisma.session.update({
      where: { id: s3.id },
      data: { room: "705, SEED" },
    });
  }
  if (s4) {
    await prisma.session.update({
      where: { id: s4.id },
      data: { room: "705, SEED" },
    });
  }
  if (s5) {
    await prisma.session.update({
      where: { id: s5.id },
      data: {
        room: "705, SEED",
        deckUrl: "https://cdn.filestackcontent.com/jwmynnt5Q8SD68qQLaCd",
        recordingUrl: "#recording-prd-305-s5",
        transcriptSummary: [
          "Overview: Growth loops as a compounding Product-Led Growth alternative to linear paid funnels—usage creates more usage, making each subsequent cycle easier or stronger without proportional marketing spend.",
          "Anatomy of a Growth Loop: Trigger (notification, need, curiosity) -> Action (posting, inviting, creating, sharing) -> Reward (recognition, utility, status) -> Reinvestment (Network Density, Content Volume, Liquidity, Personalization, Reputation). Key test: 'After users do this, does the product become better at growing?'",
          "Case Examples: Instagram vs. Netflix; non-digital loops (Gold Spot × Jungle Book bottle-cap stickers, Lay's Tazos); LinkedIn (30–50 connections activation threshold); Amway (recruitment decay without underlying value).",
          "Math & Failure Modes: Track Cycle Time, Conversion Rate, Participation Rate, and Reinvestment Rate. Watch for spam/engagement bait, quality decay, trust loss, broken economics, and algorithm shifts.",
          "Live Exercise (City Swipe — 2030 Gen Z hyper-local dating app, $150k/city, 60% 3-month churn): Mapped 5×5 block geographic density thresholds and Trigger -> Action -> Reward -> Reinvestment.",
          "ODC Briefing (Chrysalis / ThinkRoom): India K-12 market ($66B, 10.7% CAGR, 3.4L private schools, live in 25,000+ classrooms). Challenge: scale from ~800 schools to 5,000 schools / ₹400 Cr revenue in 3 years. V1 deck (5–6 slides + 2–4 page note) due before Dec 11 hot seat with founder Chitra; V2 due Dec 15.",
        ].join("\n\n"),
      },
    });

    const students = await prisma.student.findMany({ orderBy: { createdAt: "asc" } });
    const rohan = students.find((s) => s.email.includes("rohan")) ?? students[0];
    const ananya = students.find((s) => s.email.includes("ananya")) ?? students[0];

    await prisma.sessionDiscussion.createMany({
      data: [
        {
          sessionId: s5.id,
          studentId: rohan.id,
          question:
            "In the Gold Spot × Jungle Book bottle-cap example, why did Bhanu say 'reinvestment is not about repurchase'?",
          visibility: "CLASS_BOARD",
          isAnonymous: false,
          status: "ANSWERED",
          answer:
            "Repurchase is just repeat consumption. The reinvestment was the child sticking Jungle Book stickers and negotiating with parents to normalize Gold Spot at home—which turned one consumer's action into household distribution.",
          answeredBy: "Mr. Bhanu Potta",
          upvotes: 13,
        },
        {
          sessionId: s5.id,
          studentId: ananya.id,
          question:
            "For the Chrysalis ODC (800 -> 5,000 schools / ₹400 Cr in 3 years), should our V1 deck focus more on ThinkRoom's AI renewal loop or on school-principal referral distribution?",
          visibility: "CLASS_BOARD",
          isAnonymous: false,
          status: "OPEN",
          upvotes: 11,
        },
      ],
    });

    await prisma.coursePost.create({
      data: {
        courseId: prd.id,
        studentId: ananya.id,
        sessionId: s5.id,
        title: "Chrysalis ODC Brief & Key Numbers from Session 5 (Dec 11 Hot Seat)",
        body: "Key facts Bhanu shared for the Capstone Boardroom Growth Bet:\n- Market: India K-12 ($66B, 10.7% CAGR), ~3.4 lakh private schools (SAM ~1 lakh), Chrysalis live in 25,000+ classrooms.\n- Product: ThinkRoom curriculum + new AI product line (100% renewal rate after 3-year revenue plateau).\n- Target: Scale from ~800 schools to 5,000 schools / ₹400 Cr revenue in 3 years.\n- Format: Dec 11 (9:00 AM–1:15 PM, arrive 8:50 AM), 20-min hot seat with founder Chitra. V1: 5–6 slides + 2–4 page note; V2 final on Dec 15.",
        flair: "EXAM_PREP",
        isPinned: false,
        upvotes: 21,
      },
    });
  }

  console.log("Updated PRD-305 Session 5 & ODC data successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
