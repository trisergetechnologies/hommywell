import Logo from "@/components/brand/Logo";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <a
        href="#top"
        className="flex items-center justify-center gap-2 border-b border-white/10 bg-white/5 py-3.5 text-sm font-semibold text-white/90 transition hover:bg-accent hover:text-white"
      >
        <ArrowUp size={16} />
        Back to top
      </a>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo size="lg" />
          <p className="mt-5 max-w-xs text-sm leading-7 text-white/65">
            Home appliances for everyday comfort — heaters, geysers, bulbs,
            fans, and more.
          </p>
        </div>

        <div>
          <h3 className="font-display mb-5 text-base font-semibold">Shop</h3>
          <ul className="space-y-3 text-sm text-white/65">
            <li><Link href="/products" className="transition hover:text-white">All Products</Link></li>
            <li><Link href="/categories/heaters" className="transition hover:text-white">Heaters</Link></li>
            <li><Link href="/categories/geysers" className="transition hover:text-white">Geysers</Link></li>
            <li><Link href="/categories/bulbs" className="transition hover:text-white">Bulbs</Link></li>
            <li><Link href="/categories/fans" className="transition hover:text-white">Fans</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display mb-5 text-base font-semibold">Help</h3>
          <ul className="space-y-3 text-sm text-white/65">
            <li><Link href="/account" className="transition hover:text-white">My Account</Link></li>
            <li><Link href="/cart" className="transition hover:text-white">Cart</Link></li>
            <li><Link href="/wishlist" className="transition hover:text-white">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display mb-5 text-base font-semibold">Contact</h3>
          <ul className="space-y-4 text-sm text-white/65">
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 text-accent" />
              <span>+91 9266619428</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 text-accent" />
              <span>support@hommywell.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-accent" />
              <span>West Vinod Nagar, Delhi, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hommywell. All rights reserved.</p>
          <p>Designed for modern Indian homes.</p>
        </div>
      </div>
    </footer>
  );
}
