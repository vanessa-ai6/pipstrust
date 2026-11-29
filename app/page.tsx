import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import CryptoMarquee from "@/components/home/CryptoMarquee";
import Features from "@/components/home/Features";
import Services from "@/components/home/Services";
import CustomerChat from "@/components/home/CustomerChat";
import { Testimonials } from "@/components/home/testimonials";
import Floating from "@/components/home/Floating";
import { InvestmentPlans } from "@/components/home/InvestmentPlans";

/**
 * Homepage content only.
 * The global preloader is mounted once in app/layout.tsx.
 */
export default function LandingPage() {
  return (
    <main>
      <NavBar />
      <CryptoMarquee />

      {/* The global preloader is responsible for the initial page experience. */}
      <HeroSection isPreloaderDone={true} />
      <HowItWorks />
      <CustomerChat />

      <div>
        <InvestmentPlans />
        <Features />
      </div>

      <Services />
      <Testimonials />
      <Floating />
      <Footer />
    </main>
  );
}
