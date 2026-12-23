import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { coursesJsonLd, pageMetadata } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "課程介紹｜兒童武術・幼兒體操翻滾・散打・射箭・太極拳",
  description:
    "林口、桃園武藝課程：幼兒武術（3-6歲）、兒童武術（6-13歲）、幼兒與兒童翻滾、散打、弓授道傳統射箭、太極拳。結合武術、體能與防身，適合幼兒、國小學童與成人。",
  path: "/courses",
});

const COURSES = [
  {
    title: "幼兒武藝課程（3-6歲）",
    alt: "抱拳行禮的幼兒武藝學員插圖",
    text: "透過遊戲情境引導肢體探索，結合步伐跳躍、感統前庭覺與抱拳禮儀，培養專注力與自信有禮的好品格。",
  },
  {
    title: "兒童武藝課程（6-13歲）",
    alt: "持棍練武的兒童武藝學員插圖",
    text: "把握協調專注黃金期，結合傳統武術與體適能。端正脊柱體態、強化拳腿爆發力，並學習防身脫困與抗壓心性。",
  },
  {
    title: "幼兒翻滾課程（2-6歲）",
    alt: "練習平衡動作的幼兒翻滾學員插圖",
    text: "透過趣味翻滾遊戲刺激前庭覺與平衡感，強化核心肌群與安全護身技巧，降低跌倒受傷機率並建立探索自信。",
  },
  {
    title: "兒童翻滾課程（7-12歲）",
    alt: "在軟墊上空翻的兒童翻滾學員插圖",
    text: "從基礎墊上滾翻到進階空翻技巧，強化核心爆發力與空間感知，學習安全落地緩衝，在防護中勇敢突破自我。",
  },
  {
    title: "散打課程",
    alt: "穿戴護具的散打學員插圖",
    text: "結合傳統武術與現代搏擊，精修拳法、腿法、貼身摔與步法防禦。具備高強度體能訓練與全方位實戰攻防技術。",
  },
  {
    title: "弓授道課程（傳統射箭）",
    alt: "拉弓瞄準的弓授道傳統射箭學員插圖",
    text: "無機械輔助的傳統扳指射法，結合丹田身法與直覺射擊，舒展體態、沈澱浮躁情緒，達成身心意念的極致整合。",
  },
  {
    title: "太極拳課程",
    alt: "練習太極拳的學員插圖",
    text: "慢速流暢動作活絡筋骨、關節減壓不傷膝。結合腹式呼吸與重心轉換，強化下肢穩定、舒緩疲勞並安定心神。",
  },
];

export default function CoursesPage() {
  return (
    <section className={`container ${styles.list}`}>
      <JsonLd data={coursesJsonLd(COURSES)} />
      <h1 className={styles.srOnly}>課程介紹</h1>
      {COURSES.map((course, index) => (
        <article key={course.title} className={styles.card}>
          <div className={styles.media}>
            <Image
              src={`/images/course-${index + 1}.png`}
              alt={course.alt}
              fill
              sizes="(max-width: 767px) 100vw, 672px"
              className={styles.image}
              priority={index === 0}
            />
          </div>
          <div className={styles.body}>
            <div className={styles.copy}>
              <h2 className={styles.title}>{course.title}</h2>
              <p className={styles.text}>{course.text}</p>
            </div>
            <div className={styles.actions}>
              <a href="https://lin.ee/vB23raf" target="_blank" rel="noopener noreferrer" className={`${styles.pill} ${styles.line}`}>
                林口教室 LINE
              </a>
              <a href="https://lin.ee/VUvtdtj" target="_blank" rel="noopener noreferrer" className={`${styles.pill} ${styles.accent}`}>
                桃園教室 LINE
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
