export const org = {
  name: "Hellgate Capital",
  ein: "42-2753891",
  entityType: "Domestic Non-Profit Corporation, Public Benefit Corporation",
  state: "Montana",
  registrationDate: "April 30, 2026",
  address: "900 S Higgins, Missoula, MT 59801",
  facultyAdvisor: "Steven Klimkiewicz",
  email: "info@hellgatecapital.org",
} as const;

export const mission =
  "To advance financial literacy and investment education among students through hands-on instruction, securities research, portfolio analysis, and workshops open to the school community. Education is the dominant and primary activity of this corporation.";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/team", label: "Team" },
] as const;

export const homeContent = {
  whoWeAre:
    "Hellgate Capital is a student-run nonprofit incorporated in Montana. We teach investing by doing it. Students conduct real equity research, build financial models, present investment theses, and manage a supervised portfolio as a hands-on educational exercise. We are governed by a student Board of Directors under the supervision of a Faculty Advisor.",
  features: [
    {
      title: "Learn by Doing",
      description:
        "Students research companies, present recommendations, and vote on trades in a supervised portfolio that serves as a live classroom.",
    },
    {
      title: "Securities Research",
      description:
        "Board members conduct original equity research including fundamental analysis, DCF modeling, and comparable company analysis.",
    },
    {
      title: "Community Workshops",
      description:
        "We host workshops open to the Hellgate High School community covering budgeting, compound interest, market basics, and finance careers.",
    },
  ],
} as const;

export const aboutContent = {
  history:
    "Founded in 2026 by students at Hellgate High School in Missoula, Montana, Hellgate Capital was built on a simple idea: the best way to learn investing is to actually do it. Students research companies, build models, debate investment theses, and vote on real trades, all in a structured, supervised educational setting.",
  governance:
    "Hellgate Capital is governed by a five-member student Board of Directors consisting of a President, Vice President, Secretary, Treasurer, and At-Large Director. A Faculty Advisor serves in a non-voting supervisory capacity. All investment activity is conducted as an incidental educational exercise under Board oversight and Faculty Advisor supervision. No person receives compensation or personal financial return from the corporation's activities. Net investment returns are distributed to charitable organizations selected by the Board.",
  legalStatus:
    "Hellgate Capital is an independent nonprofit corporation and a separate legal entity from Hellgate High School and Missoula County Public Schools.",
} as const;

export const whatWeDoContent = [
  {
    title: "Learn by Doing",
    description:
      "The centerpiece of Hellgate Capital is a supervised investment portfolio that serves as a live classroom. Students don't just study markets; they research companies, build valuation models, present buy and sell recommendations to the full Board, and vote on real trades. Every decision is a lesson.",
  },
  {
    title: "Securities Research",
    description:
      "Board members conduct original equity research including fundamental analysis, DCF modeling, and comparable company analysis. Investment theses are presented and debated before any Board vote.",
  },
  {
    title: "Community Workshops",
    description:
      "We host workshops open to the broader Hellgate High School community covering budgeting, compound interest, market basics, and career paths in finance.",
  },
  {
    title: "Charitable Impact",
    description:
      "Net investment returns are distributed to charitable organizations selected by the Board, consistent with the corporation's exempt purposes under IRC Section 501(c)(3). No student receives personal financial benefit from the corporation's investment activities.",
  },
] as const;

export const teamMembers = [
  { name: "Davis Bodnar", title: "President" },
  { name: "Name TBD", title: "Vice President" },
  { name: "Name TBD", title: "Secretary" },
  { name: "Name TBD", title: "Treasurer" },
  { name: "Name TBD", title: "At-Large Director" },
  { name: org.facultyAdvisor, title: "Faculty Advisor" },
] as const;
