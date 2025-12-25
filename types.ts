
export type Category = 'Indoor' | 'Outdoor' | 'Bouquets' | 'Succulents' | 'Gifts';

export interface PlantCare {
  water: string;
  light: string;
  humidity: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  care: PlantCare;
  isBestseller?: boolean;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}
