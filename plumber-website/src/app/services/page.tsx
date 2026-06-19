import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import EmergencyBanner from "@/components/EmergencyBanner";
import { SERVICES } from "@/lib/content";
import { CITY_PROVINCE } from "@/lib/business";

export const metadata: Metadata = {
  title: `Plumbing Services | ${CITY_PROVINCE}`,
  description:
    "Drain cleaning, water heater installation, leak detection, fixture installation and general plumbing repair.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-pipe-gradient py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="font-display text-xs font-bold uppercase tracking-widest text-amber">
              Our Services
            </span>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-white sm:text-5xl">
              Licensed plumbing, done properly
            </h1>
            <p className="mt-4 max-w-xl text-white/75">
              Every job comes from the same licensed crew — no subcontracting
              your problem out to a stranger.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <EmergencyBanner />
    </>
  );
}
