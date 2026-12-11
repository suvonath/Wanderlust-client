
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

import { Button } from "@/components/ui/button";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Michael Chen",
    location: "Singapore",
    image: "/person1.png",
    review:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/person2.png",
    review:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
  },
  {
    id: 3,
    name: "David Wilson",
    location: "London, UK",
    image: "/person1.png",
    review:
      "Our Thailand Vacation Was An Unforgettable Experience. Everything Was Perfectly Organized, From The Hotel To The Guided Tours. Highly Recommended!",
  },
  {
    id: 4,
    name: "Emma Watson",
    location: "Toronto, Canada",
    image: "/person2.png",
    review:
      "Wanderlust Made Our Family Vacation Truly Special. The Destinations Were Beautiful, The Service Was Excellent, And Every Moment Was Memorable.",
  },
];

export default function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!api) return;

    const updateButtons = () => {
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    updateButtons();

    api.on("select", updateButtons);
    api.on("reInit", updateButtons);

    return () => {
      api.off("select", updateButtons);
      api.off("reInit", updateButtons);
    };
  }, [api]);

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8 lg:px-12">

        {/* Section Header */}
        <div className="mb-8 flex items-center justify-between gap-4">

          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              What Travelers Say
            </h2>

            <p className="mt-2 text-sm text-gray-500 md:text-base">
              Real experiences from our happy travelers
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex shrink-0 items-center gap-3">

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous testimonial"
              disabled={!canScrollPrev}
              onClick={() => api?.scrollPrev()}
              className="size-10 rounded-full border-gray-300 text-gray-500 hover:border-cyan-600 hover:text-cyan-600 disabled:cursor-not-allowed disabled:opacity-40 sm:size-11"
            >
              <ArrowLeft className="size-5" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next testimonial"
              disabled={!canScrollNext}
              onClick={() => api?.scrollNext()}
              className="size-10 rounded-full border-gray-300 text-gray-500 hover:border-cyan-600 hover:text-cyan-600 disabled:cursor-not-allowed disabled:opacity-40 sm:size-11"
            >
              <ArrowRight className="size-5" />
            </Button>

          </div>
        </div>

        {/* Testimonials Carousel */}
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: false,
            slidesToScroll: 1,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">

            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="basis-full pl-4 md:basis-1/2"
              >
                <div className="flex h-full min-h-[225px] items-stretch justify-between gap-4 border border-gray-100 p-4 sm:gap-5 sm:p-5 md:p-4 lg:gap-6 lg:p-5">

                  {/* Review Content */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-1">

                    <p className="font-serif text-base leading-[1.2] text-gray-900 sm:text-lg lg:text-xl">
                      "{testimonial.review}"
                    </p>

                    {/* Customer Information */}
                    <div className="mt-5">
                      <h3 className="font-serif text-sm font-medium text-cyan-700 sm:text-base">
                        — {testimonial.name}
                      </h3>

                      <p className="ml-5 mt-0.5 text-xs text-gray-500">
                        {testimonial.location}
                      </p>
                    </div>

                  </div>

                  {/* Customer Image */}
                  <div className="relative w-[35%] shrink-0 self-stretch overflow-hidden sm:w-[34%] md:w-[36%]">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="(max-width: 768px) 35vw, 18vw"
                      className="object-cover"
                    />
                  </div>

                </div>
              </CarouselItem>
            ))}

          </CarouselContent>
        </Carousel>

      </div>
    </section>
  );
}
