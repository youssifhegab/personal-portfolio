import type { CaseStudy, Content } from "@/content/types";
import styles from "./CaseStudyItem.module.css";

interface CaseStudyItemProps {
  study: CaseStudy;
  labels: Content["work"]["labels"];
}

export function CaseStudyItem({ study, labels }: CaseStudyItemProps) {
  return (
    <article className={styles.study}>
      <header>
        <h3>{study.title}</h3>
        <p className="muted">{study.company}</p>
      </header>
      <dl className={styles.facts}>
        <div className={styles.decision}>
          <dt>{labels.decision}</dt>
          <dd>{study.decision}</dd>
        </div>
        <div>
          <dt>{labels.situation}</dt>
          <dd>{study.situation}</dd>
        </div>
        {study.tradeOff && (
          <div>
            <dt>{labels.tradeOff}</dt>
            <dd>{study.tradeOff}</dd>
          </div>
        )}
        <div>
          <dt>{labels.result}</dt>
          <dd>{study.result}</dd>
        </div>
      </dl>
    </article>
  );
}
