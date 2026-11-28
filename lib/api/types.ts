export interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
  code?: string;
}

export interface ApiPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiCategory {
  name: string;
  slug: string;
  description?: string;
  tagline?: string;
  image?: string;
}

export interface ApiProductImage {
  url?: string;
  alt?: string;
  fileId?: string;
}

export interface ApiProductListItem {
  publicId: string;
  slug: string;
  name: string;
  description?: string;
  price: number;
  mrp?: number;
  fromPrice?: number;
  toPrice?: number;
  inStock?: boolean;
  stock?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  images?: ApiProductImage[];
  categories?: Array<{ name?: string; slug?: string } | string>;
  rating?: number;
  badge?: string;
  brand?: string;
  color?: string;
  defaultVariantPublicId?: string;
}

export interface ApiProductDetail extends ApiProductListItem {
  powerRating?: string;
  capacity?: string;
  voltage?: string;
  material?: string;
  energyRating?: string;
  warranty?: string;
  dimensions?: string;
  careInstructions?: string;
  safetyNotes?: string;
  discountPercentage?: number;
  variants?: Array<{
    publicId: string;
    attributes?: Array<{ name?: string; value?: string }>;
    price?: number;
    mrp?: number;
    stock?: number;
  }>;
}

export interface ApiAuthUser {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  roles?: string[];
  activeRole?: string;
}

export interface ApiCartItem {
  product?: string | { publicId?: string; slug?: string };
  productPublicId?: string;
  name: string;
  image?: string;
  price: number;
  mrp?: number;
  quantity: number;
  subtotal?: number;
  variantPublicId?: string;
  variantLabel?: string;
}

export interface ApiCart {
  items: ApiCartItem[];
  itemsTotal?: number;
  taxAmount?: number;
  deliveryCharge?: number;
  grandTotal?: number;
}

export interface ApiAddress {
  slug: string;
  fullName: string;
  phone: string;
  street: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  isDefault?: boolean;
}

export interface ApiOrder {
  _id: string;
  orderNumber: string;
  items: Array<{
    name: string;
    image?: string;
    price: number;
    quantity: number;
    subtotal?: number;
  }>;
  grandTotal?: number;
  itemsTotal?: number;
  deliveryCharge?: number;
  taxAmount?: number;
  paymentMethod?: string;
  paymentStatus?: string;
  orderStatus?: string;
  createdAt?: string;
  shippingAddress?: {
    fullName?: string;
    phone?: string;
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
  };
}
