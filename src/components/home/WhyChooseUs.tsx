
import {
  ShieldCheck,
  Map,
  Headset,
} from "lucide-react";

const features = [
  {
    id: 1,
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
    icon: Map,
  },
  {
    id: 3,
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#edfbfd] px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1310px]">

        {/* Section Heading */}
        <div className="mb-9 text-center md:mb-12">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Why Choose Wanderlust
          </h2>

          <p className="mt-3 text-sm text-gray-500 md:text-base">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="min-h-[180px] border border-gray-100 bg-white px-7 py-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:px-8"
              >
                {/* Icon */}
                <Icon className="mb-4 size-8 text-cyan-600" strokeWidth={2.5} />

                {/* Title */}
                <h3 className="font-serif text-xl font-medium text-gray-900 md:text-2xl">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
