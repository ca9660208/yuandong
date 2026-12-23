import type { Metadata } from "next";
import Link from "next/link";
import ResponsiveImage from "@/components/ResponsiveImage";
import SectionTitle from "@/components/SectionTitle";
import { FACEBOOK_URL, pageMetadata } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "元動力武藝空間｜林口・桃園兒童武術、散打、翻滾、射箭、太極拳",
  description:
    "元動力武藝空間在新北市林口與桃園市設有武藝教室，提供兒童武術、幼兒體操翻滾、散打、弓授道射箭、太極拳與防身課程，另有兒童夏令營、冬令營，從運動中培養專注、自信與情緒管理。",
  path: "/",
});

type Promo = {
  title: string;
  /** 桌機一行；手機在「｜」處斷成兩行 */
  description: [string, string];
  features: string;
  price: string;
  note: [string, string];
  cta: string;
  image: { desktop: string; mobile: string; alt: string };
};

/** 報名／預約統一導向 Facebook 粉絲專頁 */
const SIGNUP_URL = FACEBOOK_URL;

const FEATURES = [
  {
    title: "兒童武術・幼兒體操",
    text: "在新北市林口與桃園市的武藝教室，我們以幼兒武術、幼兒體操翻滾與兒童武術團體課程，帶孩子從遊戲與國術基本功開始，養成運動習慣。",
  },
  {
    title: "防身・情緒教育",
    text: "課程融入防身術、武術禮儀與情緒教育，讓孩子學會保護自己、尊重他人，希望他們在面對衝突或霸凌時，多一分冷靜與自信。",
  },
  {
    title: "散打・射箭・太極拳",
    text: "從散打的實戰攻防、弓授道傳統射箭的專注，到太極拳的緩和舒展，國小學童到成人都能找到適合自己的武藝課程。",
  },
  {
    title: "兒童夏令營・冬令營",
    text: "寒暑假的冬令營與夏令營，結合防身術、翻滾、射箭、手作與兵器，讓孩子在團體活動中鍛鍊體能與專注力。",
  },
];

const PROMOS: Promo[] = [
  {
    title: "營隊活動",
    description: ["冬令營／夏令營／專案課程", "防身術・翻滾・射箭・手作・兵器"],
    features: "◆ 安全防身　◆ 體能鍛鍊　◆ 專注創作",
    price: "NT$ 11,000",
    note: ["早鳥優惠", "原價 NT$ 14,000"],
    cta: "馬上報名",
    image: { desktop: "/images/promo-camp-desktop.png", mobile: "/images/promo-camp-mobile.png", alt: "營隊學員在戶外練習傳統射箭" },
  },
  {
    title: "課程體驗",
    description: ["興趣・從心出發", "武藝・散打・翻滾・射箭・太極拳"],
    features: "◆ 幼稚園　◆ 國小　◆ 成人",
    price: "NT$ 400",
    note: ["單堂體驗", "原價 NT$ 600"],
    cta: "馬上預約",
    image: { desktop: "/images/promo-trial-desktop.png", mobile: "/images/promo-trial-mobile.png", alt: "老師指導幼兒練習武術動作" },
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <ResponsiveImage
          alt=""
          desktop={{ src: "/images/home-hero-desktop.png", width: 2132, height: 737 }}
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
                alt={promo.image.alt}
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
              <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className={styles.button}>
                {promo.cta}
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.features}>
        <SectionTitle>認識元動力</SectionTitle>
        <div className={`container ${styles.featureGrid}`}>
          {FEATURES.map((feature) => (
            <div key={feature.title}>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureText}>{feature.text}</p>
            </div>
          ))}
        </div>
        <Link href="/courses" className={styles.button}>
          查看課程介紹
        </Link>
      </section>
    </>
  );
}
