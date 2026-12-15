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
    mapQuery: "新北市林口區仁愛路二段502號",
    qr: "/images/qr-linkou.png",
    line: "https://lin.ee/vB23raf",
  },
  {
    id: "taoyuan",
    name: "桃園教室",
    phone: "0932053605",
    contact: "林老師",
    address: "桃園區大德一街91號1樓",
    mapQuery: "桃園市桃園區大德一街91號",
    qr: "/images/qr-taoyuan.png",
    line: "https://lin.ee/VUvtdtj",
  },
];

const SOCIALS = [
  { href: "https://www.facebook.com/profile.php?id=100067067222371", icon: "/images/icon-facebook.png", label: "Facebook" },
  { href: "https://www.instagram.com/ckp_martial_arts/", icon: "/images/icon-instagram.png", label: "Instagram" },
];

function GoogleMap({ name, query }: { name: string; query: string }) {
  return (
    <div className={styles.map}>
      <iframe
        title={`${name}地圖`}
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
        className={styles.mapFrame}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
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
              <GoogleMap name={room.name} query={room.mapQuery} />
            </div>
          </section>

          <section className={styles.lineSection}>
            <div className={`container ${styles.lineCard}`}>
              <h2 className={styles.lineTitle}>{room.name}官方 LINE</h2>
              <div className={styles.qrWrap}>
                <a href={room.line} target="_blank" rel="noopener noreferrer" aria-label={`加入${room.name}官方 LINE`}>
                  <Image src={room.qr} alt={`${room.name}官方 LINE QR Code`} width={192} height={192} />
                </a>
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
