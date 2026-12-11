import Banner from "@/components/home/Banner";
import CTASection from "@/components/home/CTASection";
import FeaturedDestinations from "@/components/home/FeaturedDestinations";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="overflow-hidden border-2 border-cyan-600">
        <Banner />
      </div>

      <FeaturedDestinations />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </main>
  );
}
