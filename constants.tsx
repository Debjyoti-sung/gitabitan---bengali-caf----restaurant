
import { MenuItem, Offer, Review } from './types';

export const COLORS = {
  primary: '#0b0b0b',
  accent: '#c9a44c',
};

export const CONTACT_INFO = {
  address: "Santeshwarpur, Thikra Mirgoda Road, Mirgoda, Ramnagar, Purba Medinipur, West Bengal",
  openingTime: "12:00 PM – 11:00 PM",
  whatsapp: "7501556657",
  call: "8972551175",
  email: "ajitkumarasish@gmail.com",
  instagram: "https://www.instagram.com/gitabitancafe_and_restaurant/",
  facebook: "https://www.facebook.com/ajitkumar.patra.583/"
};

export const SUBTLE_QUOTES = {
  home: "পেট ভরলে মন ভালো থাকে, আর মন ভালো থাকলে সব ভালো।",
  menu: "ডায়েট কাল থেকে, আজ শুধু কবজি ডুবিয়ে খাওয়া।",
  about: "সংস্কৃতি মানেই তো আড্ডা আর পেটভরা খাওয়ার গল্প।",
  contact: "যোগাযোগ রাখুন, বিশেষ করে যখন খিদে পাবে।",
  offer: "সুযোগ হাতছাড়া করো না, বিশেষ করে যদি সেটা মিষ্টি হয়।",
  gallery: "আগে দর্শনধারী, তারপর গুণবিচারী—জিভে জল আসা শুধু সময়ের অপেক্ষা।"
};

export const TODAY_SPECIAL = {
  title: "Zamindari Chicken Thali",
  description: "Our signature slow-cooked chicken with fragrant Gobindobhog rice and seasonal bitters.",
  image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800",
  dateLabel: "Today: " + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
};

export const MOMENTS_TODAY = [
  { url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=400', caption: 'Fresh preparations at 12 PM' },
  { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=400', caption: 'Warm lunch vibes' },
  { url: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=400', caption: 'Decor for tonight\'s dinner' }
];

export const FACEBOOK_PREVIEW = {
  text: "We just updated our evening snack menu! Check out the new fish fingers and spicy tea. See you soon!",
  date: "Post from 2 hours ago"
};

export const LOCAL_REVIEWS = [
  { id: 'l1', name: 'Subhajit', area: 'Ramnagar', comment: 'The Mutton Kosha here is incomparable. Best place in town for family dinner.', rating: 5 },
  { id: 'l2', name: 'Priya', area: 'Mirgoda', comment: 'Loved the peaceful environment. Perfect for a quiet afternoon tea.', rating: 5 },
  { id: 'l3', name: 'Amit', area: 'Contai', comment: 'Quality is consistent every time I visit. Highly recommended.', rating: 4 }
];

export const POETRY_QUOTES = [
  {
    bengali: "আমার সকল রসের ধারা তোমাতেই আজ মিলবে কি",
    english: "Will all the streams of my joy merge in you today?",
    author: "Rabindranath Tagore"
  }
];

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200', title: 'The Ambiance' },
  { url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200', title: 'Culinary Craft' },
  { url: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=1200', title: 'Zamindari Spirit' },
  { url: 'https://images.unsplash.com/photo-1626777553730-b8f6973ab2d4?q=80&w=1200', title: 'Heritage Platter' },
  { url: 'https://images.unsplash.com/photo-1542362567-b0343e26466b?q=80&w=1200', title: 'Royal Spices' },
  { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200', title: 'Nightly Glow' }
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Mochar Chop',
    bengaliName: 'মোচার চপ',
    description: 'Crispy deep-fried croquettes made from banana flower and spices.',
    price: 180,
    category: 'Starter',
    image: 'https://images.unsplash.com/photo-1601050633647-8f8f2f3ee429?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Bhetki Paturi',
    bengaliName: 'ভেটকি পাতুরি',
    description: 'Barramundi fillet marinated in mustard paste and steamed in banana leaves.',
    price: 450,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1626777553730-b8f6973ab2d4?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Kosha Mangsho',
    bengaliName: 'কষা মাংস',
    description: 'Slow-cooked mutton in a rich, velvety gravy with aromatic spices.',
    price: 520,
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1542362567-b0343e26466b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Mishti Doi',
    bengaliName: 'মিষ্টি দই',
    description: 'The classic Bengali sweetened yogurt, fermented in earthen pots.',
    price: 120,
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1621251343048-e8d1a1969472?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Aam Panna',
    bengaliName: 'আম পান্না',
    description: 'Refreshing roasted green mango coolant with roasted cumin and black salt.',
    price: 150,
    category: 'Beverage',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'off1',
    title: 'Heritage Thali Experience',
    description: 'Enjoy a curated thali featuring our most requested signature dishes at a special price.',
    code: 'HERITAGE30',
    validUntil: 'July 15, 2025',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'off2',
    title: 'Monsoon Celebration',
    description: 'Complimentary desserts for groups of 4 or more on weekend evenings.',
    code: 'SWEETMONSOON',
    validUntil: 'August 30, 2025',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Sourav Ganguly',
    comment: 'The Kosha Mangsho took me back to my roots. Exceptional ambiance.',
    rating: 5,
    date: 'Jan 15, 2025'
  },
  {
    id: 'r2',
    name: 'Anirban Bhattacharya',
    comment: 'Pure poetry on a plate. The Mishti Doi is as authentic as it gets.',
    rating: 5,
    date: 'Feb 02, 2025'
  }
];
