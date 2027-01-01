import type { Content } from "@/content/types";
import styles from "./Experience.module.css";

interface ExperienceProps {
  experience: Content["experience"];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <section className="wrap section" id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">{experience.heading}</h2>
      <ol className={styles.jobs}>
        {experience.jobs.map((job) => (
          <li className={styles.job} key={job.id}>
            <p className="muted">{job.dates}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="muted">
                <bdi>{job.company}</bdi> · {job.location}
              </p>
              <p className={styles.summary}>{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
