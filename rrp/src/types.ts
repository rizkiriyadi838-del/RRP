export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  material: string;
  sizes: string[];
  colors: string[];
  image: string;
  images?: string[];
  isFeatured?: boolean;
}

export interface CartItem {
  id: string; // unique identifier representing product_id + size + color
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface OutfitMixMatch {
  Atasan?: Product;
  Bawahan?: Product;
  Outerwear?: Product;
  Aksesoris?: Product;
}
