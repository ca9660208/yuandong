import type { Metadata } from "next";

/**
 * 正式網址：部署時設定環境變數 NEXT_PUBLIC_SITE_URL（例：https://example.com）。
 * 未設定時，在 Vercel 上會使用專案的正式網域。
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const SITE_NAME = "元動力武藝空間";
export const FOUNDER = "林政儒";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=100067067222371";
export const INSTAGRAM_URL = "https://www.instagram.com/ckp_martial_arts/";

export const CLASSROOMS = [
  {
    id: "linkou",
    name: "林口教室",
    phone: "0932053605",
    contact: "林老師",
    address: "林口區仁愛路二段502號2樓之1",
    mapQuery: "新北市林口區仁愛路二段502號",
    region: "新北市",
    locality: "林口區",
    street: "仁愛路二段502號2樓之1",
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
    region: "桃園市",
    locality: "桃園區",
    street: "大德一街91號1樓",
    qr: "/images/qr-taoyuan.png",
    line: "https://lin.ee/VUvtdtj",
  },
];

export const KEYWORDS = [
  "元動力", "原動力", "園動力", "林政儒",
  "新北市武藝", "林口武藝", "桃園市武藝", "桃園武藝",
  "武藝", "武術", "國術", "散打", "翻滾", "弓授道", "射箭", "太極拳", "防身",
  "兒童武術", "兒童操練", "兒童運動", "兒童團體",
  "幼兒武術", "幼兒體操", "幼兒團體", "幼兒團練",
  "兒童夏令營", "兒童冬令營", "夏令營", "冬令營",
  "霸凌", "情緒教育",
];

const OG_IMAGE = { url: "/images/og.jpg", width: 1200, height: 630, alt: `${SITE_NAME}：讓孩子眼裡有光、心中有火、腳下有根` };

/** 各頁共用：標題、描述、canonical 與社群分享資訊 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title}｜${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "zh_TW",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [OG_IMAGE] },
  };
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** 全站結構化資料：品牌、網站與兩間教室 */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SportsOrganization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: ["元動力", "元動力武藝"],
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      foundingDate: "2018",
      founder: { "@type": "Person", name: FOUNDER },
      sport: ["武術", "散打", "體操翻滾", "射箭", "太極拳"],
      sameAs: [FACEBOOK_URL, INSTAGRAM_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "元動力",
      url: SITE_URL,
      inLanguage: "zh-Hant-TW",
      publisher: { "@id": ORGANIZATION_ID },
    },
    ...CLASSROOMS.map((room) => ({
      "@type": "SportsActivityLocation",
      "@id": `${SITE_URL}/contact#${room.id}`,
      name: `${SITE_NAME} ${room.name}`,
      url: `${SITE_URL}/contact#${room.id}`,
      image: `${SITE_URL}/images/og.jpg`,
      telephone: `+886${room.phone.slice(1)}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "TW",
        addressRegion: room.region,
        addressLocality: room.locality,
        streetAddress: room.street,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(room.mapQuery)}`,
      sameAs: [room.line],
      parentOrganization: { "@id": ORGANIZATION_ID },
    })),
  ],
};

export function coursesJsonLd(courses: { title: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.title,
        description: course.text,
        url: `${SITE_URL}/courses`,
        provider: { "@id": ORGANIZATION_ID, "@type": "SportsOrganization", name: SITE_NAME },
      },
    })),
  };
}
