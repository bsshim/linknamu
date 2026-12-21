export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 여기만 수정하면 페이지 내용이 바뀝니다.
// TODO: 아래는 보여주기용 더미값입니다. 실제 이름·소개·사진·링크로 교체하세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile.svg", // 더미 사진: public/ 폴더에 실제 사진을 넣고 경로를 바꾸세요
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://github.com",
      description: "코드 저장소",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://www.linkedin.com",
      description: "경력 · 이력",
    },
    {
      id: "blog",
      title: "Blog",
      url: "https://example.com",
      description: "개발 기록",
    },
  ],
};
