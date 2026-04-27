export interface Product {
  id: number;
  name: string;
  category: 'Laptops' | 'Desktops' | 'Accessories';
  specs: string;
  price: number;
  originalPrice?: number;
  image: string;
  tag?: string;
  inStock: boolean;
  limited?: boolean;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: any;
  color: string;
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
}
