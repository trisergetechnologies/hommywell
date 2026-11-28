import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  /** Visual size preset */
  size?: "sm" | "md" | "lg" | "header";
  /** Wrap in a home link */
  href?: string | false;
  className?: string;
};

/**
 * Wide wordmark (~1524×404). Header height matches the search bar (44px)
 * so the logo reads clearly without stretching the header.
 */
const sizes = {
  sm: { height: 36 },
  md: { height: 44 },
  lg: { height: 56 },
  header: { height: 48 },
} as const;

export default function Logo({
  size = "md",
  href = "/",
  className = "",
}: LogoProps) {
  const height = sizes[size].height;
  // Keep wordmark aspect (~3.77:1)
  const width = Math.round(height * 3.77);

  const img = (
    <Image
      src="/hommywell-logo.png"
      alt="Hommywell"
      width={width}
      height={height}
      priority
      unoptimized
      className={`object-contain object-left ${className}`}
      style={{ height, width: "auto", maxWidth: "none" }}
    />
  );

  if (href === false) return img;

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center"
      aria-label="Hommywell home"
    >
      {img}
    </Link>
  );
}
