import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "課程介紹",
};

const COURSES = [
  {
    title: "幼兒武藝課程（3-6歲）",
    text: "透過遊戲情境引導肢體探索，結合步伐跳躍、感統前庭覺與抱拳禮儀，培養專注力與自信有禮的好品格。",
  },
  {
    title: "兒童武藝課程（6-13歲）",
    text: "把握協調專注黃金期，結合傳統武術與體適能。端正脊柱體態、強化拳腿爆發力，並學習防身脫困與抗壓心性。",
  },
  {
    title: "幼兒翻滾課程（2-6歲）",
    text: "透過趣味翻滾遊戲刺激前庭覺與平衡感，強化核心肌群與安全護身技巧，降低跌倒受傷機率並建立探索自信。",
  },
  {
    title: "兒童翻滾課程（7-12歲）",
    text: "從基礎墊上滾翻到進階空翻技巧，強化核心爆發力與空間感知，學習安全落地緩衝，在防護中勇敢突破自我。",
  },
  {
    title: "散打課程",
    text: "結合傳統武術與現代搏擊，精修拳法、腿法、貼身摔與步法防禦。具備高強度體能訓練與全方位實戰攻防技術。",
  },
  {
    title: "弓授道課程（傳統射箭）",
    text: "無機械輔助的傳統扳指射法，結合丹田身法與直覺射擊，舒展體態、沈澱浮躁情緒，達成身心意念的極致整合。",
  },
  {
    title: "太極拳課程",
    text: "慢速流暢動作活絡筋骨、關節減壓不傷膝。結合腹式呼吸與重心轉換，強化下肢穩定、舒緩疲勞並安定心神。",
  },
];

export default function CoursesPage() {
  return (
    <section className={`container ${styles.list}`}>
      <h1 className={styles.srOnly}>課程介紹</h1>
      {COURSES.map((course, index) => (
        <article key={course.title} className={styles.card}>
          <div className={styles.media}>
            <Image
              src={`/images/course-${index + 1}.png`}
              alt=""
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
            {/* 依 Figma：導向各教室官方 LINE（目前連到聯絡頁的 QR 區塊） */}
            <div className={styles.actions}>
              <Link href="/contact#linkou" className={`${styles.pill} ${styles.line}`}>
                林口教室 LINE
              </Link>
              <Link href="/contact#taoyuan" className={`${styles.pill} ${styles.accent}`}>
                桃園教室 LINE
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
