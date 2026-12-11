
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative isolate flex min-h-[280px] w-full items-center justify-center overflow-hidden bg-gray-900 px-5 py-16 text-center sm:min-h-[300px]">

      {/* Background Image */}
      <Image
        src="/CTA.png"
        alt="Beautiful tropical island viewed from above"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl text-white">

        <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
          Ready To Start Your Journey?
        </h2>

        <p className="mt-3 text-sm text-white/90 sm:text-base">
          Join thousands of travelers who have discovered the world with us
        </p>

        {/* CTA Button */}
        <Link
          href="/destinations"
          className="mt-8 inline-flex min-h-11 items-center justify-center gap-4 bg-white px-6 py-3 text-xs font-medium uppercase tracking-wide text-gray-900 transition-colors hover:bg-cyan-600 hover:text-white"
        >
          Book Your Trip Today
          <ArrowRight className="size-4" />
        </Link>

      </div>
    </section>
  );
}
