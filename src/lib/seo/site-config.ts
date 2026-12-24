/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "The Fernsby",
  title: "The Fernsby 더 펀즈비 | 계단 하나에 방 여섯 개",
  description: "뒷골목 저택을 고친 작은 호텔. 건물 단면에서 불 켜진 방을 고르고 바로 예약을 신청하세요.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
