import type { Product } from "@/data/products";
import type { ApiCart, ApiCartItem, ApiProductDetail, ApiProductListItem } from "./types";

function firstImage(images?: Array<{ url?: string }>, fallback = "/images/products/heater-image.webp") {
  const url = images?.find((img) => img?.url)?.url;
  return url || fallback;
}

function categoryName(product: ApiProductListItem) {
  const first = product.categories?.[0];
  if (!first) return "Products";
  if (typeof first === "string") return first;
  return first.name || first.slug || "Products";
}

export function mapApiProduct(product: ApiProductListItem | ApiProductDetail): Product {
  const detail = product as ApiProductDetail;
  const images = (product.images || [])
    .map((img) => img.url)
    .filter((url): url is string => Boolean(url));

  return {
    id: product.publicId,
    slug: product.slug,
    name: product.name,
    category: categoryName(product),
    price: Number(product.price) || 0,
    oldPrice: Number(product.mrp || product.price) || 0,
    image: firstImage(product.images),
    images: images.length ? images : undefined,
    rating: Number(product.rating ?? 0),
    badge: product.badge || undefined,
    description: product.description || undefined,
    brand: detail.brand,
    color: detail.color,
    powerRating: detail.powerRating,
    capacity: detail.capacity,
    voltage: detail.voltage,
    material: detail.material,
    energyRating: detail.energyRating,
    warranty: detail.warranty,
    dimensions: detail.dimensions,
    careInstructions: detail.careInstructions,
    safetyNotes: detail.safetyNotes,
    inStock: product.inStock !== false,
  };
}

export function mapApiCartItem(item: ApiCartItem & {
  productId?: string | null;
  productSlug?: string | null;
}): {
  product: Product;
  quantity: number;
} {
  const publicId =
    item.productId ||
    item.productPublicId ||
    (typeof item.product === "object" ? item.product?.publicId : undefined) ||
    (typeof item.product === "string" ? item.product : "") ||
    item.name;

  const slug =
    item.productSlug ||
    (typeof item.product === "object" ? item.product?.slug : undefined) ||
    publicId;

  return {
    quantity: item.quantity,
    product: {
      id: publicId,
      slug,
      name: item.name,
      category: "Products",
      price: Number(item.price) || 0,
      oldPrice: Number(item.mrp || item.price) || 0,
      image: item.image || "/images/products/heater-image.webp",
      rating: 0,
    },
  };
}

export function mapApiCart(cart: ApiCart | null | undefined) {
  return (cart?.items || []).map(mapApiCartItem);
}
