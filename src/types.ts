export type FlavorCategory = 'all' | 'signature' | 'cheese' | 'set' | 'side';

export interface Product {
  id: string;
  nameKo: string;
  nameEn: string;
  category: FlavorCategory;
  price: number;
  originalPrice?: number;
  description: string;
  shortDesc: string;
  flavorNotes: string[];
  crispiness: number; // 1-5
  juiciness: number;   // 1-5
  richness: number;    // 1-5
  image: string;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
  isBest?: boolean;
  isSignature?: boolean;
  origin: string; // e.g., '국내산 한돈 1등급 안심'
  detailedIngredients: string[];
  volume: string; // e.g., '정식 1인분 (220g)'
  badgeText?: string;
}

export type JournalCategory = 'all' | 'story' | 'recipe' | 'philosophy' | 'news';

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  categoryLabel: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  content: string[]; // paragraph blocks
  quote?: string;
  tags: string[];
  likes: number;
  relatedProductId?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption: 'single' | 'set' | 'takeout';
}

export interface StoreLocation {
  id: string;
  nameKo: string;
  nameEn: string;
  address: string;
  hours: string;
  phone: string;
  image: string;
  specialty: string;
  description: string;
  badge: string;
  mapUrl?: string;
}

export interface TasteRecommendation {
  recommendedFlavorId: string;
  flavorName: string;
  tagline: string;
  explanation: string;
  tastingNotes: string[];
  pairingAdvice: string;
}

