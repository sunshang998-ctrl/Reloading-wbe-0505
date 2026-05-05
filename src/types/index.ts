export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
  author?: string;
}

export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
}
