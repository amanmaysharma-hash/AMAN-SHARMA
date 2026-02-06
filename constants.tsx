
import React from 'react';
import { Product } from './types';
import { 
  Shirt, 
  Watch, 
  Coffee, 
  Image as ImageIcon, 
  ShoppingBag, 
  Cylinder, 
  Zap, 
  ShieldCheck, 
  Clock, 
  DollarSign 
} from 'lucide-react';

export const DTF_PRODUCTS: Product[] = [
  {
    id: 'dtf-1',
    name: 'Customized T-Shirts',
    description: 'High-quality DTF transfers on 100% cotton and polyester blends.',
    category: 'DTF',
    image: 'https://picsum.photos/seed/tshirt/600/600'
  },
  {
    id: 'dtf-2',
    name: 'Hoodies & Sweatshirts',
    description: 'Vibrant, stretchable prints that dont crack on heavy garments.',
    category: 'DTF',
    image: 'https://picsum.photos/seed/hoodie/600/600'
  },
  {
    id: 'dtf-3',
    name: 'Custom Caps',
    description: 'Precision DTF printing for hats and headwear of all shapes.',
    category: 'DTF',
    image: 'https://picsum.photos/seed/cap/600/600'
  },
  {
    id: 'dtf-4',
    name: 'Tote Bags',
    description: 'Eco-friendly bags with bold, durable custom branding.',
    category: 'DTF',
    image: 'https://picsum.photos/seed/tote/600/600'
  }
];

export const SUBLIMATION_PRODUCTS: Product[] = [
  {
    id: 'sub-1',
    name: 'Customized Bottles',
    description: 'Sleek metal bottles with permanent, full-color wraps.',
    category: 'Sublimation',
    image: 'https://picsum.photos/seed/bottle/600/600'
  },
  {
    id: 'sub-2',
    name: 'Mugs & Cups',
    description: 'Dishwasher-safe ceramic mugs with high-gloss finishes.',
    category: 'Sublimation',
    image: 'https://picsum.photos/seed/mug/600/600'
  },
  {
    id: 'sub-3',
    name: 'Photo Frames',
    description: 'High-definition prints on specialized sublimation blanks.',
    category: 'Sublimation',
    image: 'https://picsum.photos/seed/frame/600/600'
  },
  {
    id: 'sub-4',
    name: 'Keychains',
    description: 'Custom keyrings for branding or personalized gifts.',
    category: 'Sublimation',
    image: 'https://picsum.photos/seed/keychain/600/600'
  },
  {
    id: 'sub-5',
    name: 'Corporate Gift Items',
    description: 'Bulk personalized items for employees and clients.',
    category: 'Sublimation',
    image: 'https://picsum.photos/seed/corporate/600/600'
  }
];

export const BENEFITS = [
  {
    icon: <Zap className="w-8 h-8 text-orange-500" />,
    title: 'High-resolution Prints',
    description: 'We use industry-leading machinery for ultra-sharp DTF & sublimation details.'
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
    title: 'Fade-proof Quality',
    description: 'Prints stay vibrant and wash-safe even after hundreds of cycles.'
  },
  {
    icon: <DollarSign className="w-8 h-8 text-orange-500" />,
    title: 'Bulk Discounts',
    description: 'Competitive pricing for resellers, schools, and corporate orders.'
  },
  {
    icon: <Clock className="w-8 h-8 text-orange-500" />,
    title: 'Quick Turnaround',
    description: 'Fast production and reliable delivery for all your urgent needs.'
  }
];
