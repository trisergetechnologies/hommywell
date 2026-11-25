import Link from "next/link";

export default function CategoryNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold text-[#3D2B1F]">Category not found</h1>
      <p className="mt-3 text-sm text-[#75685E]">
        That collection is not available right now.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
      >
        Back to home
      </Link>
    </main>
  );
}
