
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  CalendarDays,
  Wallet,
  Users,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const searchFields = [
  {
    label: "Location",
    placeholder: "Address, City or Zip",
    icon: MapPin,
    type: "text",
  },
  {
    label: "Date/Duration",
    placeholder: "Anytime / 3 Days",
    icon: CalendarDays,
    type: "text",
  },
  {
    label: "Budget",
    placeholder: "$0 - $3000",
    icon: Wallet,
    type: "text",
  },
  {
    label: "People",
    placeholder: "5-10",
    icon: Users,
    type: "text",
  },
];

export default function Banner() {
  return (
    <section className="relative isolate min-h-[650px] overflow-hidden bg-gray-900 md:min-h-[720px]">

      {/* Background Image */}
      <Image
        src="/Banner.png"
        alt="Beautiful tropical travel destination"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-0 bg-black/50" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[570px] flex-col items-center justify-center px-5 pb-20 pt-20 text-center text-white md:min-h-[620px]">

        <h1 className="max-w-4xl text-4xl font-light leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Discover Your
          <br />
          Next Adventure
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-7 text-white/90 sm:text-base">
          Explore breathtaking destinations and create unforgettable
          memories with our curated travel experiences.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
         <Link
  href="/destinations"
  className="inline-flex h-11 min-w-40 items-center justify-center bg-cyan-600 px-6 text-sm font-medium text-white transition-colors hover:bg-cyan-700"
>
  Explore Now
  <ArrowRight className="ml-2 size-4" />
</Link>

         <Link
  href="/destinations"
  className="inline-flex h-11 min-w-40 items-center justify-center bg-white/70 px-6 text-sm font-medium text-gray-900 backdrop-blur-sm transition-colors hover:bg-white"
>
  View Destination
</Link>
        </div>
      </div>

      {/* Travel Search Bar */}
      <div className="absolute bottom-0 left-0 z-10 w-full">
        <div className="mx-auto flex max-w-7xl flex-col gap-0 bg-white/90 backdrop-blur-md md:flex-row">

          {/* Search Fields */}
          <div className="grid flex-1 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {searchFields.map((field) => (
              <div
                key={field.label}
                className="flex flex-col justify-center border-b border-gray-300 px-5 py-3 md:border-b-0 md:border-r"
              >
                <label className="mb-1 text-sm font-semibold text-gray-800">
                  {field.label}
                </label>

                <Input
                  type={field.type}
                  placeholder={field.placeholder}
                  aria-label={field.label}
                  className="h-auto border-0 bg-transparent p-0 text-xs text-gray-600 shadow-none placeholder:text-gray-500 focus-visible:ring-0"
                />
              </div>
            ))}
          </div>

          {/* Search Button */}
          <Button
            className="h-auto min-h-14 rounded-none bg-cyan-600 px-10 text-base font-semibold text-white hover:bg-cyan-700 md:min-w-36"
          >
            <Search className="mr-2 size-4 md:hidden" />
            Search
          </Button>

        </div>
      </div>

    </section>
  );
}
