export interface Product {
  /** Backend publicId — used for cart/wishlist APIs */
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  images?: string[];
  rating: number;
  badge?: string;
  description?: string;
  brand?: string;
  color?: string;
  powerRating?: string;
  capacity?: string;
  voltage?: string;
  material?: string;
  energyRating?: string;
  warranty?: string;
  dimensions?: string;
  careInstructions?: string;
  safetyNotes?: string;
  inStock?: boolean;
}

/** @deprecated Static catalog kept only as seed reference; live UI uses the API. */
export const products: Product[] = [];

export function getProductImages(product: Product): string[] {
  if (product.images?.length) return product.images;
  return [product.image];
}
