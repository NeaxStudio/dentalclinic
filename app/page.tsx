import { TopBar } from "@/components/top-bar";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { WhyUsSection } from "@/components/why-us-section";
import { ServicesSection } from "@/components/services-section";
import { FaqSection } from "@/components/faq-section";
import { TestimonialSection } from "@/components/testimonial-section";
import { TeamSection } from "@/components/team-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main>
      <TopBar />
      <Navbar />
      <HeroSection />
      <WhyUsSection />
      <ServicesSection />
      <TeamSection />
      <TestimonialSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
