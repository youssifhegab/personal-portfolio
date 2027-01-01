import Image from "next/image";
import photo from "@/assets/portrait.webp";
import type { Content } from "@/content/types";
import { LINKS } from "@/lib/site";
import styles from "./Intro.module.css";

interface IntroProps {
  intro: Content["intro"];
}

export function Intro({ intro }: IntroProps) {
  return (
    <section className={`wrap ${styles.intro}`} aria-labelledby="intro-heading">
      <div>
        <h1 className={styles.heading} id="intro-heading">
          {intro.heading}
        </h1>
        <p className={styles.text}>{intro.text}</p>
        <ul className={styles.links}>
          <li>
            <a className={styles.button} href={LINKS.resume}>
              {intro.resume}
            </a>
          </li>
          <li>
            <a href={LINKS.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={`mailto:${LINKS.email}`}>{intro.email}</a>
          </li>
        </ul>
      </div>
      <Image
        className={styles.photo}
        src={photo}
        alt={intro.photoAlt}
        sizes="(min-width: 1024px) 340px, 280px"
        preload
      />
    </section>
  );
}
