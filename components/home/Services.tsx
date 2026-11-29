"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { services } from "@/constants";
import CurrencyCompare from "./CurrencyCompare";

export default function Services() {
  const [showAll, setShowAll] = useState(false);

  const displayedServices = showAll
    ? services
    : services.slice(0, 3);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0a0a0a] py-16 md:py-24"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-emerald-500/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-emerald-500/[0.05] blur-[120px]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400 sm:text-sm">
            Our Services
          </span>

          <h2 className="mt-5 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Smart Investment Solutions for Your Financial Future
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-emerald-500" />

          <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
            Discover a range of investment opportunities and financial
            solutions designed to help you make informed investment decisions.
          </p>
        </div>

        {/* Services */}
        <div
          id="services-grid"
          className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayedServices.map((service, index) => (
            <Link
					key={service.id}
					href={`/services/${service.id}`}
					className="group block overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111715] transition-all duration-500 hover:-translate-y-2 hover:border-emerald-500/40 hover:shadow-[0_20px_50px_rgba(16,185,129,0.08)]"
				>
              <div className="relative h-56 w-full overflow-hidden bg-[#151d19]">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />

                <div className="absolute bottom-4 left-5">
                  <span className="rounded-md border border-emerald-400/20 bg-black/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-300 backdrop-blur-md">
                    PipsTrust
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {service.desc}
                </p>

                <div className="mt-6 h-px w-full bg-white/[0.07]" />

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Explore opportunities
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/30 text-emerald-400 transition-all duration-300 group-hover:border-emerald-500 group-hover:bg-emerald-500 group-hover:text-black">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Read more */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="services-grid"
            onClick={() => setShowAll((current) => !current)}
            className="group inline-flex items-center gap-3 rounded-lg border border-emerald-500/50 bg-emerald-500 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-black transition-all duration-300 hover:bg-transparent hover:text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
          >
            {showAll ? "Show Less" : "Read More"}
            <span>{showAll ? "↑" : "↓"}</span>
          </button>
        </div>

        {/* Currency comparison */}
        <div className="mt-24 border-t border-white/[0.07] pt-16">
          <CurrencyCompare />
        </div>

      </div>

      <style jsx>{`
        @keyframes serviceFadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
