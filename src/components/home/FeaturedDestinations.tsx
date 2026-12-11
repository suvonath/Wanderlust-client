
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

import { Button } from "@/components/ui/button";

import {
  MapPin,
  CalendarDays,
  Star,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const destinations = [
  {
    id: 1,
    country: "Indonesia",
    name: "Bali Paradise",
    price: 2700,
    duration: "7 Days/6 Nights",
    rating: 4.5,
    image: "/destinations/image1.png",
  },
  {
    id: 2,
    country: "Maldives",
    name: "Tropical Escape",
    price: 3200,
    duration: "5 Days/4 Nights",
    rating: 4.8,
    image: "/destinations/image2.png",
  },
  {
    id: 3,
    country: "Nepal",
    name: "Himalayan Adventure",
    price: 1800,
    duration: "6 Days/5 Nights",
    rating: 4.7,
    image: "/destinations/image3.png",
  },
  {
    id: 4,
    country: "Switzerland",
    name: "Swiss Alps",
    price: 3500,
    duration: "8 Days/7 Nights",
    rating: 4.9,
    image: "/destinations/image4.png",
  },
  {
    id: 5,
    country: "Thailand",
    name: "Island Paradise",
    price: 2200,
    duration: "5 Days/4 Nights",
    rating: 4.6,
    image: "/destinations/image5.png",
  },
  
  {
  id: 6,
  country: "Thailand",
  name: "Island Paradise",
  price: 2200,
  duration: "5 Days/4 Nights",
  rating: 4.6,
  image: "/destinations/image6.png",
},
  
];

export default function FeaturedDestinations() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateCarousel = () => {
      setCurrent(api.selectedScrollSnap());
    };

    setCount(api.scrollSnapList().length);
    updateCarousel();

    api.on("select", updateCarousel);
    api.on("reInit", updateCarousel);

    return () => {
      api.off("select", updateCarousel);
      api.off("reInit", updateCarousel);
    };
  }, [api]);

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">

        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              Featured Destinations
            </h2>

            <p className="mt-2 text-sm text-gray-500 md:text-base">
              Handpicked travel experiences for the adventure seekers
            </p>
          </div>

          <Link
            href="/destinations"
            className="inline-flex w-fit items-center gap-3 border border-cyan-600 px-5 py-3 text-xs font-medium uppercase tracking-wide text-cyan-700 transition-colors hover:bg-cyan-600 hover:text-white"
          >
            All Destinations
            <ArrowRight className="size-4" />
          </Link>

        </div>

        {/* Destination Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">

            {destinations.map((destination) => (
              <CarouselItem
                key={destination.id}
                className="basis-[88%] pl-4 sm:basis-[65%] lg:basis-[47%] xl:basis-[47%]"
              >
                <div className="group min-w-0">

                  {/* Destination Image */}
                  <div className="relative aspect-[1.57/1] overflow-hidden bg-gray-100">

                    <Image
                      src={destination.image}
                      alt={destination.name}
                      fill
                      sizes="(max-width: 640px) 88vw, (max-width: 1024px) 65vw, 47vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Rating */}
                    <div className="absolute right-3 top-3 flex items-center gap-1 bg-white/90 px-3 py-2 text-xs font-medium text-gray-900 backdrop-blur-sm">
                      {destination.rating}
                      <Star className="size-3.5 fill-black text-black" />
                    </div>

                  </div>

                  {/* Destination Information */}
                  <div className="pt-4">

                    {/* Country and Location */}
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="size-4" />
                      <span>{destination.country}</span>
                    </div>

                    {/* Name and Price */}
                    <div className="mt-2 flex items-center justify-between gap-2">

                      <h3 className="font-serif text-xl font-medium tracking-tight text-gray-900 sm:text-2xl">
                        {destination.name}
                      </h3>

                      <p className="shrink-0 text-xl font-medium text-gray-900 sm:text-2xl">
                        ${destination.price}
                        <span className="text-xs font-normal text-gray-500">
                          /Person
                        </span>
                      </p>

                    </div>

                    {/* Duration */}
                    <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                      <CalendarDays className="size-4" />
                      <span>{destination.duration}</span>
                    </div>

                    {/* Booking Link */}
                    <Link
                      href={`/destinations/${destination.id}`}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-cyan-700 underline underline-offset-4 transition-colors hover:text-cyan-900"
                    >
                      Book Now
                      <ArrowUpRight className="size-4" />
                    </Link>

                  </div>

                </div>
              </CarouselItem>
            ))}

          </CarouselContent>
        </Carousel>

        {/* Carousel Footer */}
        <div className="mt-10 flex items-center gap-6">

          {/* Current Slide */}
          <p className="shrink-0 text-xl font-medium tabular-nums text-gray-900">
            {current + 1}/{count}
          </p>

          {/* Progress Bar */}
          <div className="relative h-px flex-1 overflow-hidden bg-gray-200">
            <div
              className="absolute left-0 top-0 h-full bg-cyan-600 transition-all duration-300"
              style={{
                width: `${count > 0 ? ((current + 1) / count) * 100 : 0}%`,
              }}
            />
          </div>

          {/* Navigation Buttons */}
          <div className="flex shrink-0 items-center gap-3">

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous destination"
              disabled={!api?.canScrollPrev()}
              onClick={() => api?.scrollPrev()}
              className="size-11 rounded-full border-gray-300 text-gray-500 hover:border-cyan-600 hover:text-cyan-600 disabled:opacity-40"
            >
              <ArrowLeft className="size-5" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next destination"
              disabled={!api?.canScrollNext()}
              onClick={() => api?.scrollNext()}
              className="size-11 rounded-full border-gray-300 text-gray-500 hover:border-cyan-600 hover:text-cyan-600 disabled:opacity-40"
            >
              <ArrowRight className="size-5" />
            </Button>

          </div>

        </div>

      </div>
    </section>
  );
}
