// Real sessions + assignments for the courses added from coach.mastersunion.org/courses (Term 3).
// Copied from each course's detail page on 2026-12-06. Times are IST. Format per session line:
//   "<title> | <dd Mon [yyyy]> | <h:mm AM> - <h:mm PM> | <room>"
// PRD-305, FIN-301, ECO-302 and HRM-304 are Coach's DTP7308, FIFI7303, MAST7308 and MAST7307 (codes kept
// because calendar events and discussions point at them).
import type { PrismaClient } from "@prisma/client";

interface CourseData {
  code: string;
  weightagePct?: number; // applied to every session of the course
  sessions: string[];
  tasks?: { title: string; due: string; weight: number; status?: "PENDING" | "OVERDUE" }[];
}

const TBD = "To be decided";

export const COACH_SESSION_DATA: CourseData[] = [
  {
    code: "CEP1",
    sessions: ["Module 4: Own The Room | 20 Nov | 11:15 AM - 01:15 PM | 905, 8th Floor, CDS"],
  },
  {
    code: "CEP-GP",
    sessions: ["What The Folio | 17 Nov | 06:45 PM - 08:45 PM | Auditorium - CDS"],
  },
  {
    code: "DTP7306",
    sessions: [
      "Session 1: Why Did AI Come Back After The Winter And Why Does It Now Compete For Attention | 17 Nov | 02:15 PM - 04:15 PM | 710",
      "Session 2: Where In The Customer Journey Does AI Actually Make Money | 25 Nov | 02:15 PM - 04:15 PM | " + TBD,
      "Session 3: What Do Ad Platforms Now Automate And Where Does AI Break | 26 Nov | 02:15 PM - 04:15 PM | " + TBD,
      "Session 4: How Does An AI-Native Studio Make A Film Without A Traditional Crew | 02 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 5: Why Do AI Companies Carry Prices That Look Absurd By Old Rules | 05 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 6: Why Does AI Land Differently In Every Sector | 08 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 7: Where Is AI Really Deployed In HR-Tech And Other Sectors And Why There | 14 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 8: How Did AI Change The Business Of One Real Company | 17 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 9: What Can AI Video Tools Do Today And What Can They Not Do | 21 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 10: How Does A Lean AI-First Business Run Content Product And Distribution | 23 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 11: Where Does AI Now Sit Inside A Website | 28 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 12: How Do You Build An Outbound Go-To-Market Machine With AI | 04 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 13: How Do You Build A Personal Brand With AI Without Sounding Generic | 06 Jan 2027 | 04:30 PM - 06:30 PM | " + TBD,
      "Session 14: Can You Apply What The Marketing Film-Making And Industries Modules Taught | 07 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
      "Session 15: Can You Apply One Operators Playbook To A Real Business | 13 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
    ],
    tasks: [{ title: "Exam 1", due: "02 Dec", weight: 25, status: "OVERDUE" }],
  },
  {
    code: "DTP7307",
    sessions: [
      "Session 1: How Do Smart Devices Sense And Think | 23 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 2: How Does A Robot Understand And Talk Back | 30 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 3: How Do You Bring It All Together Into A Working Chatbot | 04 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 4: How Do You Design And Build The Robots Body | 05 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 5: How Do You Give A Robot Ears A Voice And A Body | 07 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
    ],
    tasks: [{ title: "Capstone Project", due: "31 Dec", weight: 100 }],
  },
  {
    code: "MAST7306",
    sessions: [
      "Session 1: How Does Digital Marketing Differ From Traditional Marketing | 02 Dec | 09:00 AM - 11:00 AM | 710 Soonicorn-CDS Tower",
      "Session 2: How Do You Make Your Brand Discoverable When Customers Are Actively Searching For Your Product | 15 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 3: How Do You Create Digital Campaigns That Convert Attention Into Measurable Customer Acquisition | 26 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 4: How Do You Create Content And Social Media That Consistently Attracts Engages And Converts Customer | 28 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 5: How Do You Use Data To Continuously Optimise Digital Marketing | 04 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
    ],
    tasks: [{ title: "Group Assignment 1", due: "08 Dec", weight: 40 }],
  },
  {
    code: "SAMA7303",
    sessions: [
      "Session 1: How Can Tesla Use Market Research To Enter The Indian Market | 21 Nov | 09:00 AM - 11:00 AM | C.904, 9th Floor, Capital Building",
      "Session 2: How Can IKEA Use Qualitative Research For Market Entry In A New Country | 01 Dec | 06:45 PM - 08:45 PM | " + TBD,
      "Session 3: How Can Netflix Use Ethnography To Understand Viewing Habits In India | 05 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 4: How Can Lego Use Projective Techniques To Understand Childrens Preferences | 08 Dec | 06:45 PM - 08:45 PM | " + TBD,
      "Session 5: How Can Nike Design A Customer Survey For Its New Sneaker Launch | 16 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 6: How Can Zomato Prepare And Explore Customer Data For New Market Entry | 18 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 7: How Can McDonalds Use Chi-Square And Factor Analysis To Understand Customer Preferences | 21 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 8: How Can Coca-Cola Use Cluster Analysis For Market Segmentation | 23 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 9: How Can P&G Use Multi-Dimensional Scaling To Position Its Products | 26 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 10: How Can Unilever Craft The Right Distribution Strategy | 29 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 11: How Can Apple Measure Its Brand Equity Using The Brand Resonance Model | 05 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 12: How Can Google Implement A/B Testing To Optimize Its Product Features | 08 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 13: How Can Netflix Use Customer Lifetime Value (CLV) To Drive Profitability | 12 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 14: How Can Zepto Turn Research Insights Into Responsible Decision-Ready Recommendations | 14 Jan 2027 | 06:45 PM - 08:45 PM | " + TBD,
      "Session 15: How Can Spotify Use Pricing Research To Set Subscription Tiers In India | 15 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 16: Presentation | 15 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 17: Presentation | 15 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 18: How Can Samsung Use Conjoint Analysis To Understand Consumer Preferences For Smartphones | 15 Jan 2027 | 06:15 PM - 08:45 PM | " + TBD,
      "Session 19: How Can Starbucks Use Regression Analysis To Identify The Drivers Of Customer Satisfaction And Sales | 15 Jan 2027 | 06:15 PM - 08:45 PM | " + TBD,
      "Session 20: How Can Pepsi Design A Research Plan For A New Product Launch | 29 Jan 2027 | 06:45 PM - 08:45 PM | " + TBD,
    ],
  },
  {
    code: "SAMA7304",
    weightagePct: 5, // "every session of this course is evaluative and carries 5% weightage"
    sessions: [
      "Session 1: Why Do People Buy And How Do They Decide | 16 Nov | 11:15 AM - 01:15 PM | Unicorn 709 CDS 7th floor",
      "Session 2: What Do I Need To Learn From A Buyer Before I Have Earned The Right To Pitch | 18 Nov | 11:15 AM - 01:15 PM | " + TBD,
      "Session 3: When A Buyer Pushes Back What Is He Trying To Protect | 19 Nov | 11:15 AM - 01:15 PM | " + TBD,
      "Session 4: How Do You Demo A Product The Buyer Already Knows To A Senior Person Who Has To Defend The Decision | 08 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 5: What Do You Need To Know About A Stranger Before You Interrupt Them And What Earns You Next 60 Seconds | 09 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 6: Which Parts Of Your Outreach Should A Machine Do And Which Must You Still Do Yourself | 11 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 7: When Several People At The Table Want Different Things How Do You Find A Deal That Works For All | 11 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 8: How Do You Tell An Account Is Slipping Before It Says So And How Do You Win It Back | 12 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 9: Which Stage Is Losing The Deals | 13 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 10: When Nobody Has Heard Of You What Do You Teach A Buyer Before You Can Sell Them Anything | 15 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
    ],
  },
  {
    code: "SAMA7306",
    sessions: [
      "Session 1: What are the key differences between B2B services and product marketing? | 16 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 2: How can B2B technology brands differentiate through positioning and thought leadership? | 17 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 3: What is the role of content marketing and SEO in the B2B tech buyer journey? | 18 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 4: How do B2B tech companies generate demand and manage leads effectively? | 19 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 5: What makes Account-Based Marketing (ABM) effective in enterprise B2B? | 11 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
      "Session 6: How do analyst and influencer relations impact B2B tech positioning? | 12 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
      "Session 7: What role does CRM play in customer success and retention for B2B tech? | 13 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
      "Session 8: How can B2B technology companies use data and analytics for decision-making? | 14 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 9: How can B2B marketers measure and optimize the ROI of their efforts? | 15 Jan 2027 | 04:30 PM - 06:30 PM | " + TBD,
      "Session 10: How are emerging trends shaping the future of B2B technology marketing? | 16 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
    ],
  },
  // --- The four courses that were demo data; now real Coach data (codes kept for FK/calendar links) ---
  {
    code: "PRD-305", // Coach: DTP7308 Product Growth
    sessions: [
      "Session 1: What Should We Grow First and How Do We Prove Its The Right Growth Goal For This Stage | 16 Nov | 02:15 PM - 04:15 PM | 705, SEED",
      "Session 2: Where Is The Aha Moment Breaking | 17 Nov | 02:15 PM - 04:15 PM | " + TBD,
      "Session 3: Which Retention Signal Proves Were Scale-Ready and What Lever Moves It Most | 18 Nov | 09:00 AM - 11:00 AM | " + TBD,
      "Session 4: Which Acquisition Engine Wins In The Next 90 Days When Budget Is Constrained And Why | 19 Nov | 09:00 AM - 11:00 AM | " + TBD,
      "Session 5: What Loop Can We Build That Compounds without Increasing Marketing Spend | 20 Nov | 09:00 AM - 11:00 AM | " + TBD,
      "Session 6: What should we charge how should we package it and what must never be discounted? | 08 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 7: Which 3 experiments should we run next week and what evidence is good enough to ship? | 09 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 8: How do you win growth internally when stakeholders disagree and execs want certainty? | 10 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 9: Given limited time and imperfect data what growth strategy and 90-day plan would you bet your re... | 11 Dec | 09:00 AM - 01:15 PM | " + TBD,
    ],
    tasks: [
      { title: "Session 6 Independent Research (individual Deliverable)", due: "08 Dec", weight: 10 },
      { title: "Session 7 Independent Research (individual Deliverable)", due: "09 Dec", weight: 10 },
      { title: "Session 8 Independent Research (individual Deliverable)", due: "10 Dec", weight: 10 },
      { title: "Capstone Boardroom Growth Bet (odc)", due: "10 Dec", weight: 45 },
    ],
  },
  {
    code: "FIN-301", // Coach: FIFI7303 Financial Modelling - A
    sessions: [
      "Session 1: Can A One-Page Model Tell You In Whether An Idea Deserves Funding | 07 Dec | 11:15 AM - 01:15 PM | Unicorn 709 CDS 7th floor",
      "Session 2: What Must Be True About One Customer One Order One Unit Of Capacity For A Business To Make Money | 09 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 3: Why Do Investors Care About How Your Model Is Laid Out Not Just What Is In It | 11 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 4: How Do You Forecast Business With No Past And When Is A Circular Reference A Feature Rather Than A Bug | 19 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 5: What Happens To Your Financials If You Change Your Depreciation Method | 21 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 6: How Do Taxes Impact Your Runway And Profitability Projections | 22 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 7: How Do You Decide If A New Business Opportunity Is Financially Viable | 05 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
      "Session 8: How Do You Stress Test Your Assumptions To Understand Risk And Upside | 06 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
      "Session 9: Can You Defend Your Model In Four Minutes To People Who Have Built One Themselves | 08 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 10: What Does An Investor See On A One-Page Dashboard That They Miss In A Forty-Tab Model | 09 Jan 2027 | 11:15 AM - 01:15 PM | " + TBD,
    ],
  },
  {
    code: "HRM-304", // Coach: MAST7307 Human Resource Management - B
    sessions: [
      "Session 1: How Do You Hire People Who Fit Your Strategy And Give Them Reasons To Stay | 07 Dec | 02:15 PM - 04:15 PM | Unicorn 709 CDS 7th floor",
      "Session 2: How Do You Measure Performance And Create A Growth Trajectory | 10 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 3: How Can Coaching Help People Grow How Can Data Improve People Decisions | 14 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 4: How Do People Cost Shape Margins Motivation And Scale | 17 Dec | 04:30 PM - 06:30 PM | " + TBD,
      "Session 5: How Do You Design An Organization And Its People Practices To Support Its Strategy | 18 Dec | 09:00 AM - 11:00 AM | " + TBD,
    ],
    tasks: [{ title: "Class Participation", due: "07 Dec", weight: 30 }],
  },
  {
    code: "ECO-302", // Coach: MAST7308 Macroeconomics - A
    sessions: [
      "Session 1: Is GDP A True Measure Of Progress Or Just A Number On The Newspaper | 11 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 2: How Can RBI Control Inflation | 15 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 3: When The Indian Government Injected 20 Lakh Crores During COVID | 17 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 4: Whats Behind Indias Stagflation Puzzle And How Can Inflation And Unemployment Rise Together | 19 Dec | 11:15 AM - 01:15 PM | " + TBD,
      "Session 5: Whats Driving The Depreciation Of The Indian Rupee | 22 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 6: Why Do Households Keep Spending In Some Downturns But Cut Back Sharply In Others | 24 Dec | 09:00 AM - 11:00 AM | " + TBD,
      "Session 7: When Should A Firm Invest Today Rather Than Wait For Tomorrow | 28 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 8: Why Do Some Countries Become Rich While Others Remain Stuck | 30 Dec | 02:15 PM - 04:15 PM | " + TBD,
      "Session 9: How Should A Business Respond When A Macroeconomic Shock Suddenly Changes Demand | 06 Jan 2027 | 02:15 PM - 04:15 PM | " + TBD,
      "Session 10: How Do Trade Balances And International Capital Flows Affect Domestic Businesses | 08 Jan 2027 | 09:00 AM - 11:00 AM | " + TBD,
    ],
  },
];

const MONTHS: Record<string, string> = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};

function parseDay(s: string) {
  const [d, mon, yr] = s.trim().split(/\s+/);
  const year = yr ?? (mon === "Jan" ? "2027" : "2026");
  return `${year}-${MONTHS[mon]}-${d.padStart(2, "0")}`;
}
function to24(s: string) {
  const [, h, m, ap] = /(\d+):(\d+)\s*(AM|PM)/i.exec(s)!;
  let hh = Number(h) % 12;
  if (ap.toUpperCase() === "PM") hh += 12;
  return `${String(hh).padStart(2, "0")}:${m}`;
}

export async function loadCoachSessions(prisma: PrismaClient) {
  for (const c of COACH_SESSION_DATA) {
    const course = await prisma.course.findUnique({ where: { code: c.code } });
    if (!course) continue;
    // Idempotent: replace this course's rows only.
    await prisma.session.deleteMany({ where: { courseId: course.id } });
    await prisma.task.deleteMany({ where: { courseId: course.id } });

    for (const line of c.sessions) {
      const [title, day, range, room] = line.split(" | ").map((x) => x.trim());
      const [start, end] = range.split(" - ");
      await prisma.session.create({
        data: {
          courseId: course.id,
          title,
          date: new Date(`${parseDay(day)}T12:00:00+05:30`),
          startTime: to24(start),
          endTime: to24(end),
          room,
          weightagePct: c.weightagePct ?? null,
        },
      });
    }
    for (const t of c.tasks ?? []) {
      await prisma.task.create({
        data: {
          title: t.title,
          description: `${t.weight}% weightage`,
          category: "ASSIGNMENT",
          isMandatory: true,
          isGraded: true,
          dueDate: new Date(`${parseDay(t.due)}T23:59:00+05:30`),
          status: t.status ?? "PENDING",
          courseId: course.id,
        },
      });
    }
  }

  // The calendar (home schedule, /schedule) must agree with the sessions above, so rebuild
  // its SESSION rows from them. EVENT / ASSESSMENT / HOLIDAY rows are left alone.
  await prisma.calendarEvent.deleteMany({ where: { category: "SESSION" } });
  const all = await prisma.session.findMany({ include: { course: true } });
  for (const x of all) {
    await prisma.calendarEvent.create({
      data: {
        title: x.title,
        category: "SESSION",
        date: x.date,
        startTime: x.startTime,
        endTime: x.endTime,
        location: x.room,
        courseCode: x.course.code,
        weightagePct: x.weightagePct,
      },
    });
  }
}
