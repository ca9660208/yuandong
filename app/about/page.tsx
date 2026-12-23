import type { Metadata } from "next";
import Image from "next/image";
import { FOUNDER, pageMetadata } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "關於元動力｜創辦人林政儒老師與武術教育理念",
  description:
    "元動力武藝空間由林政儒老師於 2018 年創立，專注 3～13 歲兒童武術與幼兒武術啟蒙，結合國術、防身術、翻滾、弓授道射箭與情緒教育，陪孩子培養專注、品格與自信。",
  path: "/about",
});

const POEM = ["元亨利貞守乾坤", "動靜有常剛柔斷", "力冠群雄傳天下"];

const STORY = [
  `元動力武藝空間創立於 2018 年。創辦人${FOUNDER}老師在正式成立教室前，曾背著器材穿梭於各幼兒園之間，擔任了五年的外聘武術教練。`,
  "那五年，林老師看著無數孩子從害羞畏縮，到能穩紮穩打地出拳、眼神散發自信。直到有一年，畢業典禮上武術表演完的孩子在台下低頭不語。林老師上前詢問孩子為什麼不開心，過了 5 秒，孩子仰著頭、眼角泛淚問：「老師，我上小學以後，還可不可以繼續跟你學武術？」",
  "這句純真的提問，成為元動力武藝誕生的契機。為了不讓孩子的學習在畢業後中斷，更希望能為孩子與家長打造一個安全、專業且充滿溫度的專屬基地，林老師於 2018 年正式創立了「元動力武藝」，並相繼於板橋、林口、桃園、雲林等地開設武藝空間，將這份對武藝的熱愛與堅持傳遞給更多家庭。",
];

const VALUES = [
  "在動靜之間學會專注：透過武術套路與傳統射藝的拉弓、瞄準，訓練孩子定下心來，把專注力帶回日常與課業中。",
  "在跌倒與翻滾中建立韌性：透過專業的體操翻滾與防身訓練，讓孩子學會保護自己，更擁有面對挫折再站起來的勇氣。",
  "在禮儀與互動中培養品格：始於禮、終於禮，我們在每一堂課中融入情緒管理與尊重他人的精神，讓孩子成為內外兼修、有力量也懂得溫柔的人。",
];

const CARDS = [
  { src: "/images/about-kids.png", width: 1466, height: 788, alt: "元動力學員參加國武術錦標賽合影", text: "我們專注於 3～13 歲孩童武術啟蒙發展教育" },
  { src: "/images/about-seniors.png", width: 2729, height: 1535, alt: "林老師與年長學員課後合影", text: "我們陪伴年長者學習正確保健身體" },
];

export default function AboutPage() {
  return (
    <>
      {/* 左文右圖 */}
      <section className={`container ${styles.intro}`}>
        <div className={styles.poem}>
          <h1 className={styles.srOnly}>關於我們</h1>
          {POEM.map((line) => (
            <p key={line} className={styles.poemLine}>
              {line}
            </p>
          ))}
        </div>
        <div className={styles.introMedia}>
          <Image
            src="/images/about-intro.png"
            alt="元動力學員於戶外演練武術"
            fill
            sizes="(max-width: 767px) 100vw, 460px"
            className={styles.cover}
            priority
          />
        </div>
      </section>

      {/* 品牌故事 */}
      <section className={`container ${styles.story}`}>
        {STORY.map((paragraph) => (
          <p key={paragraph.slice(0, 12)}>{paragraph}</p>
        ))}
      </section>

      {/* 服務理念 */}
      <section className={`container ${styles.values}`}>
        <div className={styles.valuesMedia}>
          <Image
            src="/images/about-service.png"
            alt={`${FOUNDER}老師帶領學員上課`}
            fill
            sizes="(max-width: 767px) 100vw, 672px"
            className={styles.valuesImage}
          />
        </div>
        <div className={styles.valuesCopy}>
          <h2 className={styles.valuesTitle}>【不只強身健體，更是專注力、品格與情緒的修煉】</h2>
          <p>
            在元動力，我們深信傳統武術不該只是嚴肅刻板的操練，而是貼近現代孩子與成人需求的「生活修煉場」。除了紮實的中華武術，我們更融合了體操翻滾、傳統射藝（弓授道）、防身術、成人散打與養生太極，陪伴從幼兒、國小學童到成人的每一個階段：
          </p>
          <hr className={styles.divider} />
          <div className={styles.valuesList}>
            {VALUES.map((value) => (
              <p key={value.slice(0, 8)}>{value}</p>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.closing}`}>
        <p>
          從 2018 年至今，元動力武藝空間始終守在墊子旁，陪著每一位學員流汗、突破、成長。我們不只教會孩子一招一式，更希望為他們存下受用一生的自信與底氣。
        </p>
      </section>

      {/* 雙卡 */}
      <section className={`container ${styles.cards}`}>
        {CARDS.map((card) => (
          <figure key={card.src} className={styles.card}>
            <div className={styles.cardMedia}>
              <Image src={card.src} alt={card.alt} fill sizes="(max-width: 767px) 100vw, 704px" className={styles.cover} />
            </div>
            <figcaption>{card.text}</figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}
