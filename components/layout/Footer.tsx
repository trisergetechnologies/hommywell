
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  
  ArrowUp,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#3D2B1F] text-white">

      {/* Back to Top */}
      <a
        href="#top"
        className="flex items-center justify-center gap-2 bg-[#9A704D] py-4 text-sm font-semibold text-white transition hover:bg-[#805B3E]"
      >
        <ArrowUp size={16} />
        Back to top
      </a>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link href="/" className="text-3xl font-bold tracking-wide">
            Homywell
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
            Your trusted destination for winter appliances and
            home essentials. Heaters, geysers, bulbs, fans, and
            more for comfortable living.
          </p>

          <div className="mt-6 flex gap-4">
            {/* <Link href="#" aria-label="Facebook" className="rounded-full bg-white/10 p-2 transition hover:bg-[#9A704D]">
              <Facebook size={19} />
            </Link>
            <Link href="#" aria-label="Instagram" className="rounded-full bg-white/10 p-2 transition hover:bg-[#9A704D]">
              <Instagram size={19} />
            </Link> */}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Shop With Us</h3>

          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href="/products" className="transition hover:text-white">All Products</Link></li>
            <li><Link href="/categories/heaters" className="transition hover:text-white">Heaters</Link></li>
            <li><Link href="/categories/geysers" className="transition hover:text-white">Geysers</Link></li>
            <li><Link href="/categories/bulbs" className="transition hover:text-white">Bulbs</Link></li>
            <li><Link href="/categories/fans" className="transition hover:text-white">Fans</Link></li>
            <li><Link href="/wishlist" className="transition hover:text-white">Your Wishlist</Link></li>
            <li><Link href="/cart" className="transition hover:text-white">Your Cart</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Customer Service</h3>

          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href="/contact" className="transition hover:text-white">Contact Us</Link></li>
            <li><Link href="/about" className="transition hover:text-white">About Homywell</Link></li>
            <li><Link href="/faq" className="transition hover:text-white">Frequently Asked Questions</Link></li>
            <li><Link href="/shipping" className="transition hover:text-white">Shipping Information</Link></li>
            <li><Link href="/returns" className="transition hover:text-white">Returns & Refunds</Link></li>
            <li><Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="transition hover:text-white">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-bold">Get In Touch</h3>

          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin size={19} className="mt-0.5 shrink-0 text-[#C49A76]" />
              <span>New Delhi, India</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-[#C49A76]" />
              <span>+91 98765 43210</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-[#C49A76]" />
              <span>support@homywell.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-sm text-white/70 md:flex-row">

          <p>
            © 2026 Homywell. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>

            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
          </div>

          <p className="font-semibold tracking-wide text-white">
            HOMYWELL
          </p>
        </div>
      </div>

    </footer>
  );
}
