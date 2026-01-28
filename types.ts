
export interface MenuItem {
  id: string;
  name: string;
  bengaliName: string;
  description: string;
  price: number;
  category: 'Starter' | 'Main Course' | 'Dessert' | 'Beverage';
  image: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  code: string;
  validUntil: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  comment: string;
  rating: number;
  date: string;
}
