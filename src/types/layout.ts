export interface ActionConfig {
  type: string;
  payload?: Record<string, any>;
}

export interface BannerHero {
  id: string;
  type: "BANNER_HERO";
  imageUrl: string;
  action?: ActionConfig;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface ProductGrid {
  id: string;
  type: "PRODUCT_GRID_2X2";
  title: string;
  products: Product[];
}

export interface DynamicCollection {
  id: string;
  type: "DYNAMIC_COLLECTION";
  title: string;
  products: Product[];
}

export type LayoutBlock =
  | BannerHero
  | ProductGrid
  | DynamicCollection; 

  