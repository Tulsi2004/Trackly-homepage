import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedCompanies from "@/components/TrustedCompanies";
import ProblemSection from "@/components/ProblemSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductShowcase from "@/components/ProductShowcase";
import ZoomRevealSection from "@/components/tour/ZoomRevealSection";
import HorizontalPlatformGallery from "@/components/tour/HorizontalPlatformGallery";
import BenefitsSection from "@/components/BenefitsSection";
import HowItWorks from "@/components/HowItWorks";
import IndustriesSection from "@/components/IndustriesSection";
import AnalyticsPreview from "@/components/AnalyticsPreview";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustedCompanies />
        <ProblemSection />
        <FeaturesSection />
        <ProductShowcase />
        <ZoomRevealSection />
        <HorizontalPlatformGallery />
        <BenefitsSection />
        <HowItWorks />
        <IndustriesSection />
        <AnalyticsPreview />
        <Testimonials />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
