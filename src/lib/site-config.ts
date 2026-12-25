/** Single source of truth for site identity: URLs, SEO copy, and external profiles. */

export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? "https://ttiyong.art").replace(/\/$/, "");

export const SITE_NAME = "TTIYONG.ART";

/** Link-preview image (KakaoTalk, Slack, social). 1200x630. */
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "TTIYONG.ART" };

/** Search-engine ownership tokens (public by design — they are rendered into <head>). */
export const SITE_VERIFICATION = {
  google: "xMwNgQc2dRnUmcCcXZz9GQmwYoHbStnULfmXBtSRxLA",
  naver: "8c6f44fb040b188c8fc305e016c0941545a885cc",
};

export const PERSON = {
  name: { ko: "이용진", en: "Yongjin Lee" },
  jobTitles: ["브랜드 디자이너", "브랜드 빌더", "에디터", "AI 콘텐츠 크리에이터", "Brand Designer", "Editor", "AI Content Creator"],
  email: "leeyjin726@naver.com",
} as const;

export const SEO_COPY: Record<"ko" | "en", { title: string; description: string }> = {
  ko: {
    title: "띠용아트 TTIYONG.ART | 이용진 · 브랜드 디자이너 & 에디터",
    description:
      "띠용아트(TTIYONG.ART)는 브랜드의 본질을 읽고 시각으로 설계하는 글 쓰는 디자이너 이용진의 포트폴리오입니다. 로고·BI 디자인, 브랜드 빌딩, AI를 활용한 콘텐츠 제작, 에디토리얼 작업. 프리랜서 프로젝트 의뢰와 협업 제안을 받고 있습니다.",
  },
  en: {
    title: "Yongjin Lee · Brand Designer & Editor | TTIYONG.ART",
    description:
      "Portfolio of Yongjin Lee, a writing brand designer who reads a brand's essence and shapes it visually. Logo & BI design, brand building, AI-assisted content production, and editorial work. Open to freelance projects and collaborations.",
  },
};

export function seoCopy(locale: string) {
  return locale === "en" ? SEO_COPY.en : SEO_COPY.ko;
}

/**
 * External portfolio / career profiles. Shown in the footer and declared to
 * search engines (JSON-LD sameAs) so they link back to this site.
 * Add an entry here when a profile URL is ready.
 */
export const PROFILE_LINKS: { label: string; url: string; icon: "linkedin" | "notefolio" | "youtube" }[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ttiyong", icon: "linkedin" },
  { label: "Notefolio", url: "https://notefolio.net/ttiyong.art", icon: "notefolio" },
  { label: "YouTube", url: "https://www.youtube.com/@ttiyongart", icon: "youtube" },
];
