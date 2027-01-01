import type { Entry } from "@/content/types";
import styles from "./EntryList.module.css";

interface EntryListProps {
  entries: Entry[];
}

export function EntryList({ entries }: EntryListProps) {
  return (
    <dl className={styles.list}>
      {entries.map((entry) => (
        <div key={entry.id}>
          <dt>{entry.term}</dt>
          <dd>{entry.text}</dd>
        </div>
      ))}
    </dl>
  );
}
