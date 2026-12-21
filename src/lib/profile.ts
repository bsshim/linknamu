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
// TODO: 링크(links)는 아직 보여주기용 더미값입니다. 실제 링크로 교체하세요.
export const profile: Profile = {
  name: "심병섭",
  bio: "풀스택개발자 : 요즘에는 AI개발에 관심이 많아요",
  // 화면 표시 크기 144px의 2배(288px)로 받아 고해상도 화면에서도 선명하게 보이게 함
  image: "https://placehold.co/288x288/orange/white/png",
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
