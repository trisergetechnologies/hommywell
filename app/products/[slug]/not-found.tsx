import Link from "next/link";

export default function ProductNotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-[#3D2B1F]">Product not found</h1>
      <p className="mt-3 text-sm text-[#75685E]">
        This product may have been removed or the link is incorrect.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex rounded-xl bg-[#3D2B1F] px-5 py-3 text-sm font-semibold text-white"
      >
        Browse products
      </Link>
    </main>
  );
}
