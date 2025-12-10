import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eames Lounge Chair Replica',
    description: 'Iconic mid-century modern design tailored for supreme comfort.',
    details: 'Crafted with premium Italian leather and walnut wood veneer. This chair represents the epitome of modern classic design, offering both style and ergonomic support.',
    price: 1299,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1000',
    isNew: true,
    rating: 4.9
  },
  {
    id: '2',
    name: 'Nordic Ceramic Vase',
    description: 'Minimalist matte finish vase for contemporary homes.',
    details: 'Hand-thrown ceramic with a matte textured finish. Perfect for dried flowers or as a standalone sculptural piece.',
    price: 49,
    category: 'Decor',
    image: 'https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?auto=format&fit=crop&q=80&w=1000',
    rating: 4.5
  },
  {
    id: '3',
    name: 'Industrial Pendant Light',
    description: 'Brushed copper finish hanging lamp for dining areas.',
    details: 'A statement piece for any dining room or kitchen island. Features a warm copper interior that casts a soft, inviting glow.',
    price: 189,
    category: 'Lighting',
    image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=1000',
    rating: 4.7
  },
  {
    id: '4',
    name: 'Linen Throw Pillow',
    description: '100% organic washed linen pillow case.',
    details: 'Soft, breathable, and durable. These pillows add a touch of relaxed elegance to any sofa or bed.',
    price: 35,
    category: 'Decor',
    image: 'https://images.unsplash.com/photo-1579656381226-5fc70ac80eb5?auto=format&fit=crop&q=80&w=1000',
    rating: 4.2
  },
  {
    id: '5',
    name: 'Walnut Coffee Table',
    description: 'Solid wood coffee table with mid-century tapered legs.',
    details: 'Sustainably sourced walnut wood. Finished with a natural oil wax to protect the surface while keeping the wood grain visible.',
    price: 450,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=1000',
    rating: 4.8
  },
  {
    id: '6',
    name: 'Abstract Canvas Print',
    description: 'Large scale abstract art print, framed in oak.',
    details: 'High-quality giclee print on archival canvas. The neutral color palette complements a wide range of interior styles.',
    price: 220,
    category: 'Art',
    image: 'https://images.unsplash.com/photo-1549887552-93f8efb87275?auto=format&fit=crop&q=80&w=1000',
    isNew: true,
    rating: 4.6
  },
  {
    id: '7',
    name: 'Concrete Desk Lamp',
    description: 'Modern desk lamp with a concrete base.',
    details: 'Combines raw concrete with sleek metal. Adjustable arm allows you to direct light exactly where you need it.',
    price: 85,
    category: 'Lighting',
    image: 'https://images.unsplash.com/photo-1507473888900-52a1b2d8f743?auto=format&fit=crop&q=80&w=1000',
    rating: 4.4
  },
  {
    id: '8',
    name: 'Velvet Armchair',
    description: 'Luxurious deep green velvet armchair.',
    details: 'Plush velvet upholstery with high-density foam cushioning. The perfect reading chair for a cozy corner.',
    price: 599,
    category: 'Furniture',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000',
    rating: 4.9
  }
];

export const CATEGORIES = ['All', 'Furniture', 'Lighting', 'Decor', 'Art'];
