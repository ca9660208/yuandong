import Image from "next/image";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <Image src="/images/logo.png" alt="元動力武藝空間" width={48} height={48} className={styles.logo} />
          <div className={styles.copyright}>
            <p>© 元動力武藝空間</p>
            <p>版權所有・隱私權政策</p>
          </div>
        </div>
        <div className={styles.links}>
          <p className={styles.linksTitle}>相關連結</p>
          {/* Figma 中為「連結佔位」，待提供實際連結後替換 */}
          <div className={styles.icons}>
            {[1, 2, 3].map((n) => (
              <Image key={n} src="/images/icon-link.svg" alt="" width={24} height={24} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
