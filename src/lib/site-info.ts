/** 플랫폼 이름과 운영자 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 열기 전에 실제 정보로 바꾼다. */
export const siteInfo = {
  name: "하루클래스",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "요리, 드로잉, 사진, 뜨개, 홈가드닝, 글쓰기를 하루에 조금씩 배우는 온라인 클래스",
  company: "",
  owner: "",
  businessNumber: "",
  mailOrderNumber: "",
  address: "",
  /** 하단에 나온다. 비우면 나오지 않는다. */
  hours: "",
  phone: "",
  email: "",
} as const;
