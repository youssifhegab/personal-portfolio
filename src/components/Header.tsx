import type { Locale } from "@/content/locales";
import type { Content } from "@/content/types";
import styles from "./Header.module.css";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  lang: Locale;
  name: string;
  nav: Content["nav"];
  otherLanguage: string;
  themeLabel: string;
}

export function Header({ lang, name, nav, otherLanguage, themeLabel }: HeaderProps) {
  const otherLang: Locale = lang === "en" ? "ar" : "en";

  return (
    <header className={`wrap ${styles.header}`}>
      <p className={styles.name}>{name}</p>
      <nav aria-label={nav.label}>
        <ul className={styles.links}>
          <li>
            <a href="#work">{nav.work}</a>
          </li>
          <li>
            <a href="#experience">{nav.experience}</a>
          </li>
          <li>
            <a href="#skills">{nav.skills}</a>
          </li>
          <li>
            <a href="#contact">{nav.contact}</a>
          </li>
        </ul>
      </nav>
      <a className={styles.language} href={`/${otherLang}`} hrefLang={otherLang} lang={otherLang}>
        {otherLanguage}
      </a>
      <ThemeToggle label={themeLabel} />
    </header>
  );
}
