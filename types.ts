
export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDesc: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  isBestSeller?: boolean;
  isOnOffer?: boolean;
  isNew?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  verified: boolean;
  articleCount: number;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  doctor: Doctor;
  date: string;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}
