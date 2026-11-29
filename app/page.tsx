
"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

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
import Preloader from "@/components/Preloader";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const timeout = window.setTimeout(() => {
      setIsLoaded(true);
    }, 1500);

    return () => {
      window.clearTimeout(timeout);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useGSAP(() => {
    // Put landing-page GSAP animations here.
    // Do not manually remove or move React-managed elements.
  });

  return (
    <main>
      <Preloader
        isLoaded={isLoaded}
        onFinish={() => setIsPreloaderDone(true)}
      />

      <div
        className={
          !isPreloaderDone
            ? "h-screen overflow-hidden opacity-0"
            : "opacity-100 transition-opacity duration-500"
        }
      >
        <NavBar />
        <CryptoMarquee />

        <HeroSection isPreloaderDone={isPreloaderDone} />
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
      </div>
    </main>
  );
}
