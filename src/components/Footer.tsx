import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0b0b0b] px-5 py-12 text-white sm:px-8 md:px-12 md:py-16">
      <div className="mx-auto max-w-[1400px]">
        {/* Brand Section */}
        <div>
          <Link
            href="/"
            className="font-serif text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl"
          >
            Wanderlast
          </Link>

          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Your gateway to extraordinary travel experiences around the world.
          </p>
        </div>

        {/* Footer Content */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Newsletter */}
          <div>
            <h3 className="mb-2 font-serif text-sm uppercase">Newsletter</h3>

            <p className="mb-3 text-xs leading-5 text-gray-400">
              Subscribe for exclusive travel deals and inspiration.
            </p>

            <NewsletterForm />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-sm uppercase">Quick Links</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="transition-colors hover:text-white"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/my-bookings"
                  className="transition-colors hover:text-white"
                >
                  My Bookings
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="transition-colors hover:text-white"
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 font-serif text-sm uppercase">Support</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link
                  href="/help"
                  className="transition-colors hover:text-white"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-sm uppercase">Contact Us</h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="tel:7869011622"
                  className="transition-colors hover:text-white"
                >
                  786 901 1622
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@wanderland.com"
                  className="transition-colors hover:text-white"
                >
                  info@wanderland.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row">
          <p className="text-center text-xs text-gray-400 sm:text-left">
            © 2026 Wanderlust. All rights reserved.
          </p>

          {/* Social Media */}
          <div className="flex items-center gap-6">
            {/* X */}
            <Link
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-white transition-colors hover:text-cyan-400"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 13.7 4.8 22H1.7l7.3-8.4L.8 2h6.5l4.5 7.5L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z" />
              </svg>
            </Link>

            {/* LinkedIn */}
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white transition-colors hover:text-cyan-400"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.3 18V9.6H5.5V18h2.8ZM6.9 8.4a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM18.5 18v-4.6c0-2.5-1.3-3.7-3.1-3.7a2.7 2.7 0 0 0-2.5 1.4V9.6h-2.8V18h2.8v-4.2c0-1.1.2-2.2 1.6-2.2s1.4 1.3 1.4 2.2V18h2.6Z" />
              </svg>
            </Link>

            {/* Instagram */}
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white transition-colors hover:text-cyan-400"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
