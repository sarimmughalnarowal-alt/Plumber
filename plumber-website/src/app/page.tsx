import Image from "next/image";
import Link from "next/link";
import { FiPhone, FiArrowRight, FiMapPin } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import TrustBadges from "@/components/TrustBadges";
import ServiceCard from "@/components/ServiceCard";
import AnimatedCounter from "@/components/AnimatedCounter";
import PipeDivider from "@/components/PipeDivider";
import EmergencyBanner from "@/components/EmergencyBanner";
import { BUSINESS_NAME, CITY_PROVINCE, PHONE, PHONE_TEL, SERVICE_AREAS } from "@/lib/business";
import { SERVICES, TESTIMONIALS, STATS } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-pipe-gradient">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1607472829073-7d4e7cb02e69?q=80&w=1800&auto=format&fit=crop"
            alt="Plumber tools and pipes"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <Reveal>
            <span className="inline-block rounded-full bg-amber/15 px-4 py-1 font-display text-xs font-bold uppercase tracking-widest text-amber">
              {CITY_PROVINCE} &middot; Licensed &amp; Insured
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-2xl text-balance font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Plumbing fixed right, the first time — day or night.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-5 max-w-xl text-balance font-body text-base leading-relaxed text-white/80 sm:text-lg">
              {BUSINESS_NAME} sends licensed, background-checked plumbers
              across {CITY_PROVINCE} for everything from a dripping faucet to
              a 2 a.m. burst pipe.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center justify-center gap-2 rounded-full bg-amber px-7 py-4 font-display text-base font-bold text-navy shadow-lg transition-transform hover:scale-105 active:scale-95"
              >
                <FiPhone className="h-5 w-5" />
                Call {PHONE}
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-7 py-4 font-display text-base font-bold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Get a Free Estimate
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.4} className="mt-12">
            <TrustBadges />
          </Reveal>
        </div>
      </section>

      <PipeDivider label="What We Fix" />

      {/* Services overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Everything under one licence
          </h2>
          <p className="mt-3 text-slate-ink">
            From routine maintenance to middle-of-the-night emergencies, our
            crew handles it without the runaround.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <Reveal key={stat.label} className="text-center">
              <AnimatedCounter value={stat.value} suffix={stat.suffix ?? ""} />
              <p className="mt-2 font-body text-sm text-white/70">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <PipeDivider label="What Neighbours Say" flip />

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">
            Trusted across {CITY_PROVINCE}
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm">
                <p className="flex-1 text-sm leading-relaxed text-slate-ink">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-navy/10 pt-4">
                  <p className="font-display text-sm font-bold text-navy">{t.name}</p>
                  <p className="text-xs text-slate-ink">{t.location}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Service area teaser */}
      <section className="bg-mist py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl bg-white p-8 shadow-sm lg:grid-cols-2 lg:p-12">
            <Reveal direction="left">
              <span className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-amber-dark">
                <FiMapPin className="h-4 w-4" /> Service Area
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-navy">
                Proudly serving {CITY_PROVINCE} and beyond
              </h2>
              <p className="mt-3 text-slate-ink">
                If you&apos;re in one of the communities below, we can
                usually have a technician at your door the same day.
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-1 font-display text-sm font-bold text-navy hover:text-amber-dark"
              >
                See our full service area <FiArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <Reveal direction="right" className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-navy/10 bg-navy/5 px-4 py-2 font-body text-sm font-medium text-navy"
                >
                  {area}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
