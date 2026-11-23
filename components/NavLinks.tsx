"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

const NAV_ITEMS = [
  { href: "/about", label: "關於元動力" },
  { href: "/courses", label: "課程介紹" },
  { href: "/contact", label: "聯絡我" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="主導覽">
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? `${styles.navItem} ${styles.active}` : styles.navItem}
            aria-current={active ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
