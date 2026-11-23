import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "聯絡我們",
};

const CLASSROOMS = [
  {
    id: "linkou",
    name: "林口教室",
    phone: "0932053605",
    contact: "林老師",
    address: "林口區仁愛路二段502號2樓之1",
    qr: "/images/qr-linkou.png",
  },
  {
    id: "taoyuan",
    name: "桃園教室",
    phone: "0932053605",
    contact: "林老師",
    address: "桃園區大德一街91號1樓",
    qr: "/images/qr-taoyuan.png",
  },
];

const SOCIALS = [
  { href: "https://www.facebook.com/profile.php?id=100067067222371", icon: "/images/icon-facebook.png", label: "Facebook" },
  { href: "https://www.instagram.com/ckp_martial_arts/", icon: "/images/icon-instagram.png", label: "Instagram" },
];

/** Figma「地圖待調整」示意圖；之後換成實際地圖圖片或嵌入地圖 */
function MapPlaceholder() {
  return (
    <div className={styles.map} aria-hidden>
      <span className={`${styles.road} ${styles.roadH1}`} />
      <span className={`${styles.road} ${styles.roadH2}`} />
      <span className={`${styles.road} ${styles.roadV1}`} />
      <span className={`${styles.road} ${styles.roadV2}`} />
      <Image src="/images/icon-pin.svg" alt="" width={36} height={48} className={styles.pin} />
      <p className={styles.mapNote}>地圖待調整</p>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className={styles.hero}>
        <Image
          src="/images/contact-hero.png"
          alt=""
          fill
          sizes="100vw"
          priority
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>聯絡我們</h1>
        </div>
      </section>

      {CLASSROOMS.map((room) => (
        <div key={room.id} id={room.id} className={styles.classroom}>
          <section className={styles.infoSection}>
            <SectionTitle>{room.name}</SectionTitle>
            <div className={`container ${styles.infoCard}`}>
              <dl className={styles.info}>
                <div>
                  <dt>聯絡電話</dt>
                  <dd className={styles.phone}>
                    <a href={`tel:${room.phone}`}>{room.phone}</a> {room.contact}
                  </dd>
                </div>
                <div>
                  <dt>地址</dt>
                  <dd className={styles.address}>{room.address}</dd>
                </div>
              </dl>
              <MapPlaceholder />
            </div>
          </section>

          <section className={styles.lineSection}>
            <div className={`container ${styles.lineCard}`}>
              <h2 className={styles.lineTitle}>{room.name}官方 LINE</h2>
              <div className={styles.qrWrap}>
                <Image src={room.qr} alt={`${room.name}官方 LINE QR Code`} width={192} height={192} />
              </div>
            </div>
          </section>
        </div>
      ))}

      <section className={styles.follow}>
        <SectionTitle>追蹤我們</SectionTitle>
        <div className={styles.socials}>
          {SOCIALS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <Image src={s.icon} alt="" width={48} height={48} className={styles.socialIcon} />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
