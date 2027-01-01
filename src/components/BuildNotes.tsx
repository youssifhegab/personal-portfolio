import type { Content } from "@/content/types";
import { LINKS } from "@/lib/site";
import styles from "./BuildNotes.module.css";
import { EntryList } from "./EntryList";

interface BuildNotesProps {
  build: Content["build"];
}

export function BuildNotes({ build }: BuildNotesProps) {
  return (
    <section className={styles.build} aria-labelledby="build-heading">
      <div className="wrap section">
        <h2 id="build-heading">{build.heading}</h2>
        <p className={styles.intro}>{build.intro}</p>
        <EntryList entries={build.choices} />
        <p className={styles.repo}>
          <a href={LINKS.repo}>{build.repoLink}</a>
        </p>
      </div>
    </section>
  );
}
