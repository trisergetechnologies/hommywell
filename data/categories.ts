import { Flame, Droplets, Lightbulb, Fan } from "lucide-react";

export interface CategoryPageData {
  name: string;
  slug: string;
  description: string;
  productCategories: string[];
}

export function getCategoryBySlug(slug: string) {
  const match = categories.find((category) => category.slug === slug);

  if (!match) return undefined;

  return {
    name: match.name,
    slug: match.slug,
    description: match.description,
    productCategories: match.productCategories,
  };
}

export const categories = [
  {
    name: "Heaters",
    slug: "heaters",
    description: "Room heaters and radiators for warm winter days",
    count: "Winter Comfort",
    productCategories: ["Heaters"],
    image:
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=700&auto=format&fit=crop&q=85",
    icon: Flame,
  },
  {
    name: "Geysers",
    slug: "geysers",
    description: "Instant and storage geysers for hot water at home",
    count: "Hot Water",
    productCategories: ["Geysers"],
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=700&auto=format&fit=crop&q=85",
    icon: Droplets,
  },
  {
    name: "Bulbs",
    slug: "bulbs",
    description: "LED and emergency bulbs for bright, efficient lighting",
    count: "Home Lighting",
    productCategories: ["Bulbs"],
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=700&auto=format&fit=crop&q=85",
    icon: Lightbulb,
  },
  {
    name: "Fans",
    slug: "fans",
    description: "Ceiling, pedestal, and table fans for everyday airflow",
    count: "Cooling",
    productCategories: ["Fans"],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&auto=format&fit=crop&q=85",
    icon: Fan,
  },
];
