import { Project, HeroSlide } from '../types';

export const PROJECTS: Project[] = [
  { 
    id: 1, 
    title: 'El Encino', 
    category: 'ARCHITECTURE', 
    image: '/generated/architecture.svg',
    description: '砖红灰砖不同区域之间的物理和视觉界，建筑与周围景观的和谐关系，开敞走廊作为建筑体验中不可或缺的一部分。',
    author: 'PRACTICA ARQUITECTURA',
    link: 'https://example.com/project/el-encino'
  },
  { 
    id: 4, 
    title: 'Elegant Apartment in Warm Tones', 
    category: 'INTERIORS', 
    image: '/generated/interior.svg',
    description: '原有的装饰细节在历史中早已遗失，反而成了契机：空间被重新梳理，也融入了当代极简主义。',
    author: 'VERA LEMESHKO'
  },
  { 
    id: 6, 
    title: 'Laranjeiras 住宅', 
    category: 'INTERIORS', 
    image: '/generated/interior.svg',
    description: '在克制的框架的设计语境中，使得 Laranjeiras House 在改造之后，依然带有原有的家庭气氛，同时比之前更加从容、完善。',
    author: 'MARINA SALLES'
  },
  { 
    id: 7, 
    title: '马提尼艺术展馆', 
    category: 'LANDSCAPE', 
    image: '/generated/landscape.svg',
    description: '该项目以建筑美学与家具产品的深度交融为核心，联合画廊展示手法，注入主理空间的厚重叙事基因。',
    author: '于 · 空间设计'
  },
  { 
    id: 8, 
    title: '遇餐厅', 
    category: 'INTERIORS', 
    image: '/generated/interior.svg',
    description: '在喧嚣与静谧的交界处，我们为味蕾与身心共同营造了一场栖息之所，一场关于美学与生活方式的完整盛宴。',
    author: '木维设计'
  },
  { 
    id: 9, 
    title: '现代极简展厅', 
    category: 'ARCHITECTURE', 
    image: '/generated/architecture.svg',
    description: '运用清水混凝土和自然光线，打造了一个充满静谧感与现代气息的艺术展陈空间。',
    author: '重载建筑设计'
  },
];

export const NAV_LINKS: string[] = ['首页', '关于我们', '作品集', '联系我们'];

export const CONTACT_EMAIL = 'rphl7Xtvp@163.com';
export const CONTACT_PHONE = '18815539171';
export const CONTACT_PHONE_LABEL = '18815539171（微信同号）';
export const CONTACT_WECHAT_OFFICIAL = '重载空间研究室';
export const CONTACT_WECHAT_CS = 'Reloading_Studio';

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: '/hero-bg.png',
    title: "RELOADING ARC' STUDIO",
    subtitle: '重载建筑设计工作室'
  },
  {
    image: '/slide-2.png',
    title: 'BESPOKE INTERIOR',
    subtitle: '定制主义室内空间'
  },
  {
    image: '/slide-3.png',
    title: 'PRIVATE RESIDENTIAL SPACES',
    subtitle: '私人住宅建筑空间'
  },
  {
    image: '/slide-4.png',
    title: 'TRENDY RETAIL SPACES',
    subtitle: '潮流店铺空间'
  }
];
