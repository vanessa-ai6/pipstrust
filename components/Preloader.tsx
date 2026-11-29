
"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface PreloaderProps {
  isLoaded: boolean;
  onFinish: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({
  isLoaded,
  onFinish,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const finishedRef = useRef(false);

  const [progress, setProgress] = useState(0);

  // Loading progress
  useEffect(() => {
    if (isLoaded) {
      setProgress(100);
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 99) return 99;

        return Math.min(99, prev + Math.random() * 5);
      });
    }, 200);

    return () => window.clearInterval(interval);
  }, [isLoaded]);

  // Entrance animation: run only once
  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.from(logoRef.current, {
        opacity: 0.5,
        scale: 0.8,
        duration: 1,
        y: 20,
        ease: "power3.out",
      }).from(
        progressRef.current,
        {
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5"
      );
    },
    { scope: containerRef }
  );

  // Exit animation: run when loading finishes
  useEffect(() => {
    if (!isLoaded || finishedRef.current) return;

    finishedRef.current = true;

    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: onFinish,
    });

    tl.to(logoRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.7,
      ease: "power2.in",
    }).to(
      containerRef.current,
      {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
      },
      "-=0.2"
    );

    return () => {
      tl.kill();
    };
  }, [isLoaded, onFinish]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-primary overflow-hidden"
    >
      <div ref={logoRef} className="relative mb-8">
        {/* Add your logo here */}
      </div>

      <div className="w-64 h-1 bg-primary/20 rounded-full overflow-hidden relative">
        <div
          ref={progressRef}
          className="absolute top-0 left-0 h-full bg-milk transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 font-bold text-milk uppercase tracking-widest text-xs">
        Loading... {Math.round(progress)}%
      </div>
    </div>
  );
};

export default Preloader;
