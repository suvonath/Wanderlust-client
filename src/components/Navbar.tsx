
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { name: "Home", href: "/", active: true },
  { name: "Destinations", href: "/destinations" },
  { name: "My Bookings", href: "/my-bookings" },
  { name: "Admin", href: "/admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-20 w-full bg-white px-5 py-3 shadow-sm md:px-7">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-cyan-600 ${
                link.active
                  ? "text-cyan-700 underline underline-offset-4"
                  : "text-gray-800"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu */}
        
{/* Mobile Menu */}
<div className="md:hidden">
  <Sheet>
    <SheetTrigger
      className="inline-flex size-9 items-center justify-center rounded-md hover:bg-gray-100"
      aria-label="Open navigation menu"
    >
      <Menu className="size-5" />
    </SheetTrigger>

    <SheetContent side="left" className="w-[280px]">
      <div className="mt-8 flex flex-col gap-6">
        <Link
          href="/"
          className="mb-3 text-2xl font-bold text-cyan-600"
        >
          Wanderlast
        </Link>

        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="text-sm font-medium text-gray-700 transition-colors hover:text-cyan-600"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </SheetContent>
  </Sheet>
</div>


        {/* Brand Logo */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-2xl font-extrabold tracking-tight text-cyan-600 md:static md:translate-x-0 md:text-3xl"
        >
          Wanderlast
        </Link>

        {/* Right Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/profile"
            className="flex items-center gap-1.5 text-sm font-medium text-gray-800 hover:text-cyan-600"
          >
            <UserRound className="size-4" />
            Profile
          </Link>

          <Link
            href="/login"
            className="text-sm font-medium text-gray-800 hover:text-cyan-600"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="text-sm font-medium text-gray-800 hover:text-cyan-600"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Profile */}
        <Link
          href="/profile"
          className="md:hidden"
          aria-label="Profile"
        >
          <UserRound className="size-5 text-gray-700" />
        </Link>

      </div>
    </nav>
  );
}
