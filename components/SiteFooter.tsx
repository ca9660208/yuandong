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
          <div className={styles.icons}>
            <a href="https://www.gugoodstudio.com/" target="_blank" rel="noopener noreferrer">
              <Image src="/images/partner-gu.png" alt="GU" width={89} height={90} className={styles.partner} />
            </a>
            <a href="https://taipei-omnistudio.taipei/" target="_blank" rel="noopener noreferrer">
              <Image src="/images/partner-os.svg" alt="OS" width={644} height={644} className={styles.partner} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
