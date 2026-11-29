
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);

  if (!service) {
    return { title: "Service Not Found | PipsTrust" };
  }

  return {
    title: `${service.title} | PipsTrust`,
    description: service.desc,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter(
    (item) => item.id !== service.id
  ).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src={service.img}
            alt={service.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/60" />
        </div>

        <div className="container relative mx-auto px-4 py-24 sm:px-6 lg:py-32">
          <Link
            href="/#services"
            className="mb-8 inline-flex items-center gap-2 text-sm text-emerald-400 transition hover:text-emerald-300"
          >
            <span>←</span> Back to Services
          </Link>

          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-400">
              PipsTrust Services
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl">
              {service.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              {service.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="rounded-lg bg-emerald-500 px-7 py-3.5 text-sm font-bold text-black transition hover:bg-emerald-400"
              >
                Get Started
              </Link>

              <Link
                href="/#services"
                className="rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-emerald-400 hover:text-emerald-400"
              >
                Explore Other Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="container mx-auto px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
              Overview
            </span>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              About {service.title}
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-400 sm:text-base">
              {service.overview}
            </p>
          </div>

          <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 sm:h-96">
            <Image
              src={service.img}
              alt={service.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>

        </div>
      </section>

      {/* Highlights */}
      <section className="border-y border-white/[0.07] bg-[#101613] py-20">
        <div className="container mx-auto px-4 sm:px-6">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
              What You Should Know
            </span>

            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Key Areas of {service.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Explore the important areas associated with this investment category.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2">
            {service.highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-[#0a0f0d] p-6 transition hover:border-emerald-500/40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-sm font-bold text-emerald-400">
                  0{index + 1}
                </span>

                <p className="pt-1 text-sm font-medium leading-6 text-gray-200">
                  {highlight}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Risk information */}
      <section className="container mx-auto px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-6 sm:p-8">
          <h3 className="flex items-center gap-3 text-lg font-bold text-amber-400">
            <span>!</span>
            Important Investment Information
          </h3>

          <p className="mt-4 text-sm leading-7 text-gray-400">
            {service.riskNote}
          </p>
        </div>
      </section>

      {/* Other services */}
      <section className="container mx-auto px-4 pb-20 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
              Discover More
            </span>
            <h2 className="mt-3 text-2xl font-bold">
              Explore Other Services
            </h2>
          </div>

          <Link
            href="/#services"
            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            View All Services →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((item) => (
            <Link
              key={item.id}
              href={`/services/${item.id}`}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#111715] transition hover:-translate-y-1 hover:border-emerald-500/40"
            >
              <div className="relative h-48">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-white group-hover:text-emerald-400">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {item.desc}
                </p>

                <span className="mt-5 inline-block text-sm font-semibold text-emerald-400">
                  Learn More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}
