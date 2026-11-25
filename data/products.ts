export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  rating: number;
  badge?: string;
  description?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Room Heater 2000W",
    category: "Heaters",
    price: 2499,
    oldPrice: 3499,
    image: "/images/products/heater-image.webp",
    rating: 4.5,
    badge: "Best Seller",
    description:
      "Fast-heating room heater with adjustable thermostat and tip-over protection for winter comfort.",
  },
  {
    id: 2,
    name: "Oil Filled Radiator Heater",
    category: "Heaters",
    price: 5999,
    oldPrice: 7499,
    image: "/images/products/heater-image.webp",
    rating: 4.6,
    badge: "Popular",
    description:
      "Silent oil-filled radiator that keeps rooms warm longer with low running noise.",
  },
  {
    id: 3,
    name: "Instant Water Geyser 3L",
    category: "Geysers",
    price: 3299,
    oldPrice: 4299,
    image: "/images/products/heater-image.webp",
    rating: 4.4,
    badge: "Trending",
    description:
      "Compact instant geyser for quick hot water in kitchens and bathrooms.",
  },
  {
    id: 4,
    name: "Storage Water Geyser 15L",
    category: "Geysers",
    price: 7499,
    oldPrice: 8999,
    image: "/images/products/heater-image.webp",
    rating: 4.7,
    badge: "Top Rated",
    description:
      "Energy-efficient storage geyser with rust-proof tank and high pressure suitability.",
  },
  {
    id: 5,
    name: "LED Bulb Pack of 4",
    category: "Bulbs",
    price: 499,
    oldPrice: 799,
    image: "/images/products/heater-image.webp",
    rating: 4.3,
    badge: "Value Pack",
    description:
      "Bright, low-power LED bulbs for everyday home lighting with long life.",
  },
  {
    id: 6,
    name: "Smart LED Bulb Warm White",
    category: "Bulbs",
    price: 699,
    oldPrice: 999,
    image: "/images/products/heater-image.webp",
    rating: 4.2,
    description:
      "Warm-white LED bulb that softens room light and cuts electricity use.",
  },
  {
    id: 7,
    name: "Ceiling Fan 1200mm",
    category: "Fans",
    price: 2199,
    oldPrice: 2999,
    image: "/images/products/heater-image.webp",
    rating: 4.5,
    badge: "Best Seller",
    description:
      "High-airflow ceiling fan with rust-resistant finish for year-round comfort.",
  },
  {
    id: 8,
    name: "Pedestal Fan with Timer",
    category: "Fans",
    price: 2799,
    oldPrice: 3599,
    image: "/images/products/heater-image.webp",
    rating: 4.4,
    badge: "New Arrival",
    description:
      "Adjustable pedestal fan with oscillation and timer for flexible cooling.",
  },
  {
    id: 9,
    name: "Halogen Room Heater",
    category: "Heaters",
    price: 1799,
    oldPrice: 2499,
    image: "/images/products/heater-image.webp",
    rating: 4.1,
    description:
      "Instant halogen heat for small rooms, bathrooms, and quick warm-ups.",
  },
  {
    id: 10,
    name: "Gas Geyser 6L",
    category: "Geysers",
    price: 5499,
    oldPrice: 6499,
    image: "/images/products/heater-image.webp",
    rating: 4.3,
    description:
      "Reliable gas geyser with safety cut-off for steady hot water supply.",
  },
  {
    id: 11,
    name: "Rechargeable Emergency Bulb",
    category: "Bulbs",
    price: 899,
    oldPrice: 1299,
    image: "/images/products/heater-image.webp",
    rating: 4.6,
    badge: "Useful",
    description:
      "Emergency LED bulb with backup light during power cuts.",
  },
  {
    id: 12,
    name: "Table Fan Compact",
    category: "Fans",
    price: 1499,
    oldPrice: 1999,
    image: "/images/products/heater-image.webp",
    rating: 4.2,
    description:
      "Compact table fan for desks, kitchens, and personal airflow.",
  },
  {
    id: 13,
    name: "Convector Heater Slim",
    category: "Heaters",
    price: 3999,
    oldPrice: 4999,
    image: "/images/products/heater-image.webp",
    rating: 4.4,
    badge: "New",
    description:
      "Slim convector heater that warms rooms evenly with low noise.",
  },
  {
    id: 14,
    name: "Storage Water Geyser 25L",
    category: "Geysers",
    price: 9999,
    oldPrice: 11999,
    image: "/images/products/heater-image.webp",
    rating: 4.8,
    badge: "Family Size",
    description:
      "Larger storage geyser for family bathrooms and high water demand.",
  },
  {
    id: 15,
    name: "Decorative LED Bulb Round",
    category: "Bulbs",
    price: 349,
    oldPrice: 499,
    image: "/images/products/heater-image.webp",
    rating: 4.1,
    description:
      "Soft round LED bulb for living rooms and decorative fixtures.",
  },
  {
    id: 16,
    name: "Wall Fan High Speed",
    category: "Fans",
    price: 2499,
    oldPrice: 3199,
    image: "/images/products/heater-image.webp",
    rating: 4.5,
    badge: "Powerful",
    description:
      "High-speed wall fan with oscillation for kitchens and shops.",
  },
];

export function getProductById(id: number) {
  return products.find((product) => product.id === id);
}

const galleryExtras: Record<string, [string, string]> = {
  Heaters: [
    "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1513691318900-23ae5479ad4b?w=800&auto=format&fit=crop&q=80",
  ],
  Geysers: [
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=800&auto=format&fit=crop&q=80",
  ],
  Bulbs: [
    "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&auto=format&fit=crop&q=80",
  ],
  Fans: [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop&q=80",
  ],
};

/** Main product image plus two alternate views for gallery thumbnails. */
export function getProductImages(product: Product): string[] {
  const extras = galleryExtras[product.category] ?? [
    product.image,
    product.image,
  ];

  return [product.image, extras[0], extras[1]];
}
