import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import SectionTitle from "@/components/SectionTitle";
import styles from "./page.module.css";

type Promo = {
  title: string;
  /** 桌機一行；手機在「｜」處斷成兩行 */
  description: [string, string];
  features: string;
  price: string;
  note: [string, string];
  cta: string;
  image: { desktop: string; mobile: string };
};

const PROMOS: Promo[] = [
  {
    title: "營隊活動",
    description: ["冬令營／夏令營／專案課程", "防身術・翻滾・射箭・手作・兵器"],
    features: "◆ 安全防身　◆ 體能鍛鍊　◆ 專注創作",
    price: "NT$ 11,000",
    note: ["早鳥優惠", "原價 NT$ 14,000"],
    cta: "馬上報名",
    image: { desktop: "/images/promo-camp-desktop.png", mobile: "/images/promo-camp-mobile.png" },
  },
  {
    title: "課程體驗",
    description: ["興趣・從心出發", "武藝・散打・翻滾・射箭・太極拳"],
    features: "◆ 幼稚園　◆ 國小　◆ 成人",
    price: "NT$ 400",
    note: ["單堂體驗", "原價 NT$ 600"],
    cta: "馬上預約",
    image: { desktop: "/images/promo-trial-desktop.png", mobile: "/images/promo-trial-mobile.png" },
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <ResponsiveImage
          alt=""
          desktop={{ src: "/images/home-hero-desktop.png", width: 3161, height: 962 }}
          mobile={{ src: "/images/home-hero-mobile.png", width: 780, height: 840 }}
          className={styles.heroImage}
          priority
        />
        {/* 桌機主視覺文字已在圖片中；手機版以文字呈現 */}
        <div className={styles.heroCopy}>
          <h1 className={styles.heroTitle}>
            讓孩子眼裡有光
            <br />
            心中有火　腳下有根
          </h1>
          <p className={styles.heroText}>
            武藝・散打・翻滾・射箭・太極拳
            <br />
            幼稚園／國小／成人
          </p>
        </div>
      </section>

      <section className={styles.promos}>
        <SectionTitle>最新活動</SectionTitle>
        {PROMOS.map((promo) => (
          <article key={promo.title} className={`container ${styles.card}`}>
            <div className={styles.cardMedia}>
              <ResponsiveImage
                alt=""
                desktop={{ src: promo.image.desktop, width: 2880, height: 448 }}
                mobile={{ src: promo.image.mobile, width: 1074, height: 456 }}
                className={styles.cardImage}
              />
            </div>
            <div className={styles.cardCopy}>
              <h3 className={styles.cardTitle}>{promo.title}</h3>
              <p className={styles.cardDesc}>
                {promo.description[0]}
                <span className={styles.descSep}>｜</span>
                <br className={styles.mobileBreak} />
                {promo.description[1]}
              </p>
              <p className={styles.cardFeatures}>{promo.features}</p>
            </div>
            <div className={styles.cardAction}>
              <div className={styles.price}>
                <p className={styles.priceValue}>{promo.price}</p>
                <p className={styles.priceNote}>
                  {promo.note[0]}
                  <span className={styles.descSep}>｜</span>
                  <br className={styles.mobileBreak} />
                  {promo.note[1]}
                </p>
              </div>
              <Link href="/contact" className={styles.button}>
                {promo.cta}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
