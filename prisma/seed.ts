import { PrismaClient } from "@prisma/client";
import { upsertCoachCourses } from "./coach-courses";
import { loadCoachSessions } from "./coach-sessions";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data in dependency order
  await prisma.coworkBooking.deleteMany();
  await prisma.coworkRoom.deleteMany();
  await prisma.supportTicket.deleteMany();
  await prisma.task.deleteMany();
  await prisma.session.deleteMany();
  await prisma.course.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.calendarEvent.deleteMany();
  await prisma.jobPosting.deleteMany();
  await prisma.student.deleteMany();

  const akshat = await prisma.student.create({
    data: {
      name: "Akshat Dhaundiyal",
      email: "akshat.dhaundiyal@mastersunion.org",
      enrollmentId: "MU2026-PGP-042",
      cohort: "PGP TBM 2026",
      section: "Section A",
      term: 3,
      attendancePct: 94,
      points: 215,
      fraternity: "Amazon",
      fraternityPoints: 17705,
      workExYears: 3.5,
      skills: "Product Management, SQL, Growth, Strategy",
      rollNumber: "MU26A042",
    },
  });

  const saffa = await prisma.student.create({
    data: {
      name: "Saffa Khan",
      email: "saffa.khan@mastersunion.org",
      enrollmentId: "MU2026-PGP-018",
      cohort: "PGP TBM 2026",
      section: "Section A",
      term: 3,
      attendancePct: 96,
      points: 240,
      fraternity: "Microsoft",
      fraternityPoints: 18120,
      workExYears: 3.0,
      skills: "Analytics, Python, Product Strategy",
      rollNumber: "MU26A018",
    },
  });

  const finMod = await prisma.course.create({
    data: {
      code: "FIN-301",
      title: "Financial Modelling - A",
      faculty: "Prof. Rajeev Mehta",
      mode: "InClass",
      term: 3,
      progressPct: 72,
      attendancePct: 95,
      credits: 3.0,
    },
  });

  const macro = await prisma.course.create({
    data: {
      code: "ECO-302",
      title: "Macroeconomics - A",
      faculty: "Prof. Ananya Sen",
      mode: "InClass",
      term: 3,
      progressPct: 65,
      attendancePct: 92,
      credits: 3.0,
    },
  });

  const prodGrowth = await prisma.course.create({
    data: {
      code: "PRD-305",
      title: "Product Growth",
      faculty: "Prof. Vikramaditya Rao",
      mode: "InClass",
      term: 3,
      progressPct: 80,
      attendancePct: 97,
      credits: 3.0,
    },
  });

  const hrm = await prisma.course.create({
    data: {
      code: "HRM-304",
      title: "HRM-B: People & Org",
      faculty: "Prof. Meera Kapoor",
      mode: "InClass",
      term: 3,
      progressPct: 60,
      attendancePct: 91,
      credits: 2.0,
    },
  });

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 5);

  await prisma.session.createMany({
    data: [
      {
        courseId: prodGrowth.id,
        title: "Retention Loops & Activation Metrics",
        date: today,
        startTime: "10:00",
        endTime: "11:30",
        room: "CDS-204",
        weightagePct: 10,
        recordingUrl: "#recording-prd-12",
        deckUrl: "#deck-prd-12",
        transcriptSummary: "Covered D1/D7/D30 retention cohorts and activation funnel drop-offs.",
      },
      {
        courseId: finMod.id,
        title: "DCF Valuation & Sensitivity Tables",
        date: today,
        startTime: "14:00",
        endTime: "15:30",
        room: "CB-102",
        weightagePct: 15,
        recordingUrl: "#recording-fin-10",
        deckUrl: "#deck-fin-10",
        transcriptSummary: "Built 3-statement model linked to WACC sensitivity matrix.",
      },
      {
        courseId: macro.id,
        title: "Monetary Policy & Yield Curves",
        date: tomorrow,
        startTime: "11:30",
        endTime: "13:00",
        room: "DLF-301",
        weightagePct: null,
        recordingUrl: null,
        deckUrl: "#deck-eco-08",
      },
    ],
  });

  await prisma.task.createMany({
    data: [
      {
        title: "Product Growth Deliverable: Activation Audit",
        description: "Submit 3-page activation audit for your assigned B2C product.",
        category: "ASSIGNMENT",
        isMandatory: true,
        isGraded: true,
        sectionScope: "Section A",
        dueDate: tomorrow,
        status: "PENDING",
        courseId: prodGrowth.id,
      },
      {
        title: "HRM-B Class Participation Reflection",
        description: "Short reflection on the Zappos holacracy case.",
        category: "ASSIGNMENT",
        isMandatory: true,
        isGraded: true,
        sectionScope: "Section A",
        dueDate: tomorrow,
        status: "PENDING",
        courseId: hrm.id,
      },
      {
        title: "Financial Modelling Quiz 2 (In-Class)",
        description: "MCQ + Excel formula check during session.",
        category: "QUIZ",
        isMandatory: true,
        isGraded: true,
        sectionScope: "Section A",
        dueDate: nextWeek,
        status: "PENDING",
        courseId: finMod.id,
      },
      {
        title: "HROS Club Event Feedback Form",
        description: "Optional feedback for last Friday's mixer.",
        category: "COACH_FORM",
        isMandatory: false,
        isGraded: false,
        sectionScope: null,
        dueDate: tomorrow,
        status: "PENDING",
      },
      {
        title: "Global Immersion Registration Form",
        description: "Optional interest form for Term 4 immersion.",
        category: "COACH_FORM",
        isMandatory: false,
        isGraded: false,
        sectionScope: null,
        dueDate: nextWeek,
        status: "PENDING",
      },
      {
        title: "Macroeconomics Problem Set 1",
        description: "IS-LM equilibrium calculations.",
        category: "ASSIGNMENT",
        isMandatory: true,
        isGraded: true,
        sectionScope: "Section A",
        dueDate: yesterday,
        status: "OVERDUE",
        courseId: macro.id,
      },
    ],
  });

  await prisma.announcement.createMany({
    data: [
      {
        title: "Session Cancelled: Market Research (Dec 6)",
        body: "Today's Market Research session is rescheduled to Wednesday 4:00 PM in CDS-204.",
        category: "ACADEMIC",
        isPinned: true,
      },
      {
        title: "Art of Communication – Grade Locking",
        body: "Term 3 grades for Art of Communication will lock on Dec 10 at 6:00 PM.",
        category: "ACADEMIC",
        isPinned: false,
      },
      {
        title: "Case Union 4.0 Registrations Open",
        body: "Form teams of 3–4 and submit your deck by Dec 14.",
        category: "EVENT",
        isPinned: false,
      },
      {
        title: "Cambridge University Press – Product & Analytics Role",
        body: "Applications open for candidates with 3+ years of experience.",
        category: "PLACEMENT",
        isPinned: false,
      },
    ],
  });

  await prisma.calendarEvent.createMany({
    data: [
      {
        title: "Product Growth: Retention Loops",
        category: "SESSION",
        date: today,
        startTime: "10:00",
        endTime: "11:30",
        location: "CDS-204",
        courseCode: "PRD-305",
        weightagePct: 10,
      },
      {
        title: "Financial Modelling: DCF Valuation",
        category: "SESSION",
        date: today,
        startTime: "14:00",
        endTime: "15:30",
        location: "CB-102",
        courseCode: "FIN-301",
        weightagePct: 15,
      },
      {
        title: "VIP Pre-Seed Challenge Pitch",
        category: "EVENT",
        date: today,
        startTime: "17:00",
        endTime: "18:30",
        location: "Main Auditorium",
      },
      {
        title: "Financial Modelling Quiz 2",
        category: "ASSESSMENT",
        date: nextWeek,
        startTime: "09:30",
        endTime: "10:30",
        location: "CDS-204",
        courseCode: "FIN-301",
        weightagePct: 20,
      },
    ],
  });

  const cdsPod = await prisma.coworkRoom.create({
    data: { name: "CDS Pod 201", venue: "CDS", capacity: 6, floor: "2nd Floor" },
  });
  const cbBoard = await prisma.coworkRoom.create({
    data: { name: "CB Boardroom A", venue: "CB", capacity: 10, floor: "1st Floor" },
  });
  await prisma.coworkRoom.create({
    data: { name: "DLF Focus Booth 4", venue: "DLF", capacity: 4, floor: "3rd Floor" },
  });

  await prisma.coworkBooking.createMany({
    data: [
      {
        roomId: cdsPod.id,
        studentId: akshat.id,
        title: "Case Union 4.0 Prep",
        date: today,
        startTime: "16:00",
        endTime: "17:00",
        status: "CONFIRMED",
      },
      {
        roomId: cbBoard.id,
        studentId: saffa.id,
        title: "Product Growth Group Sync",
        date: tomorrow,
        startTime: "15:00",
        endTime: "16:00",
        status: "CONFIRMED",
      },
    ],
  });

  await prisma.jobPosting.createMany({
    data: [
      {
        company: "Cambridge University Press & Assessment",
        role: "Assistant Manager, Analytics & Data Platform",
        domain: "Analytics",
        minExperienceYears: 3.0,
        location: "Gurugram / Hybrid",
        ctc: "22–26 LPA",
        deadline: nextWeek,
        isActive: true,
      },
      {
        company: "Razorpay",
        role: "Product Manager – Checkout",
        domain: "Product Management",
        minExperienceYears: 2.0,
        location: "Bengaluru",
        ctc: "28–34 LPA",
        deadline: nextWeek,
        isActive: true,
      },
      {
        company: "Zomato",
        role: "Associate Product Manager",
        domain: "Product Management",
        minExperienceYears: 1.0,
        location: "Gurugram",
        ctc: "20–24 LPA",
        deadline: yesterday,
        isActive: false,
      },
    ],
  });

  await prisma.supportTicket.createMany({
    data: [
      {
        studentId: akshat.id,
        title: "Google Calendar sync missing core academic sessions",
        category: "Integrations",
        status: "IN_PROGRESS",
        owner: "IT Support — Rohan",
        eta: "Dec 8, 2026",
      },
      {
        studentId: akshat.id,
        title: "Update 12th Roll Number (alphanumeric)",
        category: "Profile",
        status: "OPEN",
        owner: "Academic Office",
        eta: "24 hours",
      },
    ],
  });

  await upsertCoachCourses(prisma);
  await loadCoachSessions(prisma);
  console.log("Seeded Coach LMS database successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
