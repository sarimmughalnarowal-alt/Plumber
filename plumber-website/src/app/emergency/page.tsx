import type { Metadata } from "next";
import Image from "next/image";
import { FiPhone, FiClock } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import PipeDivider from "@/components/PipeDivider";
import { PHONE, PHONE_TEL, CITY_PROVINCE } from "@/lib/business";
import { FROZEN_PIPE_TIPS, FLOODING_TIPS, type EmergencyTip } from "@/lib/content";

export const metadata: Metadata = {
  title: `24/7 Emergency Plumber | ${CITY_PROVINCE}`,
  description:
    "Frozen pipes, burst pipes, spring flooding — we answer 24/7, every day of the year.",
};

function TipBlock({ tips }: { tips: EmergencyTip[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {tips.map((tip, i) => (
        <Reveal key={tip.title} delay={i * 0.06}>
          <div className="h-full rounded-2xl border border-navy/10 bg-white p-5">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-amber-dark">
              Step {i + 1}
            </span>
            <h3 className="mt-1 font-display text-base font-bold text-navy">
              {tip.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-ink">{tip.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function EmergencyPage() {
  return (
    <>
      {/* Hero with large CTA */}
      <section className="relative overflow-hidden bg-emergency">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?q=80&w=1800&auto=format&fit=crop"
            alt="Burst pipe emergency"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 font-display text-xs font-bold uppercase tracking-widest text-white">
              <FiClock className="h-3.5 w-3.5" /> 24/7/365 Response
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mx-auto mt-5 max-w-2xl text-balance font-display text-4xl font-extrabold text-white sm:text-5xl">
              Plumbing emergency? We&apos;re already on our way.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-lg text-white/85">
              Frozen pipes, burst lines, spring flooding — call now and talk
              to a real person, not a voicemail.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-9 py-5 font-display text-xl font-extrabold text-emergency shadow-2xl transition-transform hover:scale-105 active:scale-95"
            >
              <FiPhone className="h-6 w-6" />
              {PHONE}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Response time promise */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl rounded-2xl border border-navy/10 bg-white p-8 text-center shadow-sm">
          <h2 className="font-display text-2xl font-bold text-navy">
            Our response-time promise
          </h2>
          <p className="mt-3 text-slate-ink">
            For true emergencies — active flooding, no heat in winter, sewage
            backups — we aim to have a licensed technician at your door
            within the hour, anywhere in {CITY_PROVINCE}.
          </p>
        </Reveal>
      </section>

      <PipeDivider label="Frozen Pipes" />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            Frozen pipe? Here&apos;s what to do while you wait
          </h2>
          <p className="mt-2 max-w-xl text-slate-ink">
            Canadian winters are hard on plumbing. Follow these steps to
            limit damage before our crew arrives.
          </p>
        </Reveal>
        <div className="mt-8">
          <TipBlock tips={FROZEN_PIPE_TIPS} />
        </div>
      </section>

      <PipeDivider label="Spring Flooding" flip />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            Spring thaw flooding
          </h2>
          <p className="mt-2 max-w-xl text-slate-ink">
            Melting snow and heavy spring rain overload sump pumps and
            foundations fast. Act on these steps immediately.
          </p>
        </Reveal>
        <div className="mt-8">
          <TipBlock tips={FLOODING_TIPS} />
        </div>
      </section>

      {/* Sticky bottom emergency CTA */}
      <div className="sticky bottom-0 z-40 border-t border-white/10 bg-navy py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center font-display text-sm font-bold text-white sm:text-left">
            Don&apos;t wait for it to get worse — we&apos;re standing by.
          </p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex items-center gap-2 rounded-full bg-amber px-6 py-3 font-display text-sm font-bold text-navy transition-transform hover:scale-105 active:scale-95"
          >
            <FiPhone className="h-4 w-4" />
            Call {PHONE}
          </a>
        </div>
      </div>
    </>
  );
}
