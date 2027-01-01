import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Youssif Hegab | Frontend Engineer",
    description:
      "Frontend Engineer with 5+ years in React, Next.js and TypeScript. I lead frontend work from the first decision to production.",
    jobTitle: "Frontend Engineer",
  },
  name: "Youssif Hegab",
  skipLink: "Skip to content",
  nav: {
    label: "Main",
    work: "Work",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
  },
  otherLanguage: "العربية",
  themeLabel: "Switch between light and dark mode",
  intro: {
    heading: "I lead frontend work from the first decision to production.",
    text: "I'm Youssif Hegab, a Frontend Engineer in Cairo with 5+ years in React, Next.js and TypeScript. At Uberall I set my team's technical direction, shape scope with product and design, and take on high-risk work that crosses teams.",
    resume: "View résumé (PDF)",
    email: "Email me",
    photoAlt: "Youssif Hegab, smiling",
  },
  work: {
    heading: "Decisions I've made",
    labels: {
      decision: "Decision",
      situation: "Situation",
      tradeOff: "Trade-off",
      result: "Result",
    },
    studies: [
      {
        id: "data-layer",
        company: "Uberall",
        title: "Moving a whole app to a new data layer",
        decision:
          "I chose the React Query version the app could safely adopt, and planned a low-risk rollout with the architecture group that left time for testing.",
        situation:
          "Features across the app relied on an older version, so a bad upgrade could have broken any part of the product.",
        tradeOff:
          "We didn't go straight to the newest version. I set coding rules that prepare the app for it.",
        result:
          "The whole app runs on the new version, and the codebase has clear rules for the next one.",
      },
      {
        id: "bab-rizk-jameel",
        company: "DIGITAS",
        title: "Setting the foundations of a Saudi jobs platform",
        decision:
          "I decided the technology stack and application structure, and designed the public website around a content management system.",
        situation:
          "Bab Rizk Jameel, a jobs and networking platform for Saudi Arabia, needed its technical foundations and a public website.",
        result: "Administrators publish pages and content without depending on engineering.",
      },
      {
        id: "vendor-costs",
        company: "Zyda",
        title: "Cutting about $28,000 a year in vendor costs",
        decision:
          "I led two vendor replacements: Intercom to HubSpot, and Google Maps to OpenStreetMap.",
        situation: "The product relied on both vendors, and I saw that each could be replaced for less.",
        result: "We saved about $2,000 a month on Intercom and $4,000 a year on maps.",
      },
    ],
  },
  experience: {
    heading: "Experience",
    jobs: [
      {
        id: "uberall",
        title: "Frontend Engineer",
        company: "Uberall",
        location: "Germany",
        dates: "September 2025 – Present",
        summary:
          "I lead the frontend work in my team, from shaping scope with product and design to launch. I wrote the technical design for two enterprise features and led both to release, and I help set frontend standards through the architecture group.",
      },
      {
        id: "digitas",
        title: "Frontend Engineer",
        company: "DIGITAS",
        location: "UAE",
        dates: "June 2024 – May 2025",
        summary:
          "I decided the stack and structure of Bab Rizk Jameel. I also established its authentication, bot protection and error monitoring, and introduced Storybook as the shared reference for UI components.",
      },
      {
        id: "swft",
        title: "Senior Frontend Engineer",
        company: "SWFT",
        location: "Egypt",
        dates: "August 2023 – May 2024",
        summary:
          "I owned a business management app for financial and product data from inception to deployment. I chose its stack and architecture, and protected it with end-to-end tests.",
      },
      {
        id: "zyda",
        title: "Frontend Engineer",
        company: "Zyda",
        location: "Egypt",
        dates: "January 2021 – July 2023",
        summary:
          "I led two vendor replacements, established the design system with the design and development teams, extended the core product to iOS and Android with React Native, and mentored two interns.",
      },
    ],
  },
  skills: {
    heading: "Skills",
    groups: [
      { id: "core", term: "Core", text: "React, TypeScript, JavaScript, Next.js, React Native" },
      {
        id: "interface",
        term: "Interface",
        text: "Design systems, accessibility, React Aria, Radix UI, Tailwind, Storybook",
      },
      { id: "data", term: "Data", text: "React Query, GraphQL, Apollo Client, REST, WebSocket" },
      { id: "quality", term: "Quality", text: "Jest, React Testing Library, Cypress, Sentry" },
    ],
  },
  build: {
    heading: "How this site is built",
    intro: "This page follows the standards I work by, and the code is public.",
    choices: [
      {
        id: "static",
        term: "Readable without JavaScript",
        text: "Next.js builds one static page per language. Only the light and dark switch needs a script.",
      },
      {
        id: "direction",
        term: "One layout, two directions",
        text: "Spacing and alignment follow the text direction, so Arabic needs no separate layout.",
      },
      {
        id: "languages",
        term: "Two languages, kept in step",
        text: "A missing translation fails the type check, so neither language falls behind.",
      },
      {
        id: "tests",
        term: "Checked on every push",
        text: "Types, code rules, accessibility, links and narrow screens are checked in both languages.",
      },
    ],
    repoLink: "Read the code on GitHub",
  },
  contact: { heading: "Hiring for a frontend role?", resume: "Résumé (PDF)" },
};
