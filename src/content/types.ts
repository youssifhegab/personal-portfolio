export interface CaseStudy {
  id: string;
  company: string;
  title: string;
  decision: string;
  situation: string;
  tradeOff?: string;
  result: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  dates: string;
  summary: string;
}

export interface Entry {
  id: string;
  term: string;
  text: string;
}

export interface Content {
  meta: { title: string; description: string; jobTitle: string };
  name: string;
  skipLink: string;
  nav: { label: string; work: string; experience: string; skills: string; contact: string };
  otherLanguage: string;
  themeLabel: string;
  intro: { heading: string; text: string; resume: string; email: string; photoAlt: string };
  work: {
    heading: string;
    labels: { decision: string; situation: string; tradeOff: string; result: string };
    studies: CaseStudy[];
  };
  experience: { heading: string; jobs: Job[] };
  skills: { heading: string; groups: Entry[] };
  build: { heading: string; intro: string; choices: Entry[]; repoLink: string };
  contact: { heading: string; resume: string };
}
