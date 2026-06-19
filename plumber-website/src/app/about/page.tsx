import type { Metadata } from "next";
import Image from "next/image";
import { FiShield, FiAward, FiMapPin } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import AnimatedCounter from "@/components/AnimatedCounter";
import PipeDivider from "@/components/PipeDivider";
import { BUSINESS_NAME, CITY_PROVINCE, SERVICE_AREAS } from "@/lib/business";
import { STATS } from "@/lib/content";

export const metadata: Metadata = {
  title: `About Us | ${BUSINESS_NAME}`,
  description: `Licensed, WSIB-covered plumbers serving ${CITY_PROVINCE}.`,
};

const CREDENTIALS = [
  { icon: FiShield, title: "WSIB Covered", description: "Every technician is covered on every job site." },
  { icon: FiAward, title: "Licensed Gas Fitter", description: "Licence #{{GAS_LICENCE_NUMBER}} on file for gas-line work." },
  { icon: FiShield, title: "Fully Insured", description: "Liability coverage protects your home on every visit." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-pipe-gradient">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1800&auto=format&fit=crop"
            alt="Plumbing crew at work"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <span className="font-display text-xs font-bold uppercase tracking-widest text-amber">
              About {BUSINESS_NAME}
            </span>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-white sm:text-5xl">
              A local crew {CITY_PROVINCE} has trusted for years
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            Our story
          </h2>
          <div className="mt-4 space-y-4 text-slate-ink">
            <p>
              {BUSINESS_NAME} started as a single licensed plumber with a
              truck and a promise: show up on time, explain the problem
              honestly, and charge a fair CAD price. That promise hasn&apos;t
              changed, even as our crew has grown to cover all of{" "}
              {CITY_PROVINCE}.
            </p>
            <p>
              We hire and train our own technicians rather than
              subcontracting, which means the person at your door carries
              the same licence, insurance and standards every time.
            </p>
          </div>
        </Reveal>
      </section>

      <PipeDivider label="Credentials" />

      {/* Credentials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {CREDENTIALS.map((cred, i) => (
            <Reveal key={cred.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-navy/10 bg-white p-6 text-center">
                <cred.icon className="mx-auto h-8 w-8 text-amber-dark" />
                <h3 className="mt-3 font-display text-base font-bold text-navy">
                  {cred.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-ink">{cred.description}</p>
              </div>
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

      <PipeDivider label="Where We Work" flip />

      {/* Service area */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="flex items-center justify-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-amber-dark">
            <FiMapPin className="h-4 w-4" /> Service Area
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy">
            Communities we serve across {CITY_PROVINCE}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
          {SERVICE_AREAS.map((area) => (
            <span
              key={area}
              className="rounded-full border border-navy/10 bg-white px-4 py-2 font-body text-sm font-medium text-navy shadow-sm"
            >
              {area}
            </span>
          ))}
        </Reveal>
      </section>
    </>
  );
}
