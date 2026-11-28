import Link from "next/link";

import ProductForm from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  return (
    <div>
      <Link
        href="/admin/products"
        className="text-xs font-bold uppercase tracking-[0.14em] text-muted hover:text-accent"
      >
        ← Products
      </Link>
      <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
        New product
      </h1>
      <div className="mt-8">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
