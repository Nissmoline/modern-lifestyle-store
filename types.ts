export interface Product {
  id: string;
  name: string;
  description: string;
  details: string;
  price: number;
  category: string;
  image: string;
  isNew?: boolean;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  search: string;
}

export enum CheckoutStep {
  CART = 0,
  DETAILS = 1,
  SHIPPING = 2,
  PAYMENT = 3,
  SUCCESS = 4
}