import type { Content } from "@/content/types";
import { EntryList } from "./EntryList";

interface SkillsProps {
  skills: Content["skills"];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section className="wrap section" id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">{skills.heading}</h2>
      <EntryList entries={skills.groups} />
    </section>
  );
}
