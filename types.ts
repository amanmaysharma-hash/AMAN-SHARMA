
export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'DTF' | 'Sublimation';
  image: string;
}

export enum Section {
  HERO = 'hero',
  ABOUT = 'about',
  PRODUCTS = 'products',
  WHY_US = 'why-us',
  CONTACT = 'contact'
}
