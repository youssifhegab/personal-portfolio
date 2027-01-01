import { notFound } from "next/navigation";
import { BuildNotes } from "@/components/BuildNotes";
import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { PersonData } from "@/components/PersonData";
import { Skills } from "@/components/Skills";
import { getContent } from "@/content";
import { isLocale } from "@/content/locales";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);

  return (
    <>
      <PersonData jobTitle={content.meta.jobTitle} />
      <a className="skip-link" href="#main">
        {content.skipLink}
      </a>
      <Header
        lang={lang}
        name={content.name}
        nav={content.nav}
        otherLanguage={content.otherLanguage}
        themeLabel={content.themeLabel}
      />
      <main id="main" tabIndex={-1}>
        <Intro intro={content.intro} />
        <CaseStudies work={content.work} />
        <Experience experience={content.experience} />
        <Skills skills={content.skills} />
        <BuildNotes build={content.build} />
      </main>
      <Contact contact={content.contact} />
    </>
  );
}
