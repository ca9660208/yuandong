import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <Image src="/images/logo.png" alt="" width={48} height={48} className={styles.logo} priority />
          <span className={styles.brandText}>
            <span className={styles.title}>元動力武藝空間</span>
            <span className={styles.subtitle}>眼裡有光・心中有火・腳下有根</span>
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
