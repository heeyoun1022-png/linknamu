// 프로필과 링크는 이 파일만 수정하면 됩니다. 지금은 모두 보여 주기용 더미 값입니다.

export type LinkItem = {
  /** 클릭 수를 저장하는 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  description?: string;
  url: string;
  icon: string;
};

export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  // public 폴더에 사진을 넣고 경로를 바꾸세요. 예: "/me.jpg"
  image: "/avatar.svg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", description: "코드와 프로젝트", url: "https://example.com/github", icon: "💻" },
  { id: "linkedin", title: "LinkedIn", description: "경력과 이력", url: "https://example.com/linkedin", icon: "💼" },
  { id: "blog", title: "Blog", description: "배운 것을 기록합니다", url: "https://example.com/blog", icon: "✍️" },
];
