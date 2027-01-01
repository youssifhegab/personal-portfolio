import type { Content } from "@/content/types";
import { CaseStudyItem } from "./CaseStudyItem";
import styles from "./CaseStudies.module.css";

interface CaseStudiesProps {
  work: Content["work"];
}

export function CaseStudies({ work }: CaseStudiesProps) {
  return (
    <section className="wrap section" id="work" aria-labelledby="work-heading">
      <h2 id="work-heading">{work.heading}</h2>
      <div className={styles.studies}>
        {work.studies.map((study) => (
          <CaseStudyItem key={study.id} study={study} labels={work.labels} />
        ))}
      </div>
    </section>
  );
}
