import type { Content } from "@/content/types";
import { LINKS } from "@/lib/site";
import styles from "./Contact.module.css";

interface ContactProps {
  contact: Content["contact"];
}

export function Contact({ contact }: ContactProps) {
  return (
    <footer className={styles.contact} id="contact">
      <div className="wrap section">
        <h2>{contact.heading}</h2>
        <a className={styles.email} href={`mailto:${LINKS.email}`} dir="ltr">
          {LINKS.email}
        </a>
        <ul className={styles.links}>
          <li>
            <a href={LINKS.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={LINKS.github}>GitHub</a>
          </li>
          <li>
            <a href={LINKS.resume}>{contact.resume}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
