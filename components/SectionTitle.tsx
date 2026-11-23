import styles from "./SectionTitle.module.css";

/** 帶左右分隔線的區塊標題（Figma：共用 / 區塊標題） */
export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className={`container ${styles.title}`}>
      <span className={styles.line} aria-hidden />
      <h2 className={styles.text}>{children}</h2>
      <span className={styles.line} aria-hidden />
    </div>
  );
}
