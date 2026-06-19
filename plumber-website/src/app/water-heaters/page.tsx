import type { Metadata } from "next";
import Image from "next/image";
import { FiCheck, FiDollarSign } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import PipeDivider from "@/components/PipeDivider";
import EstimateForm from "@/components/EstimateForm";
import { CITY_PROVINCE } from "@/lib/business";
import { TANK_VS_TANKLESS, WATER_HEATER_BRANDS } from "@/lib/content";

export const metadata: Metadata = {
  title: `Water Heater Installation & Repair | ${CITY_PROVINCE}`,
  description:
    "Tank and tankless water heater installation, repair and replacement with financing options.",
};

const PATHS = [
  {
    title: "Installation",
    description:
      "New build or first-time install, sized correctly for your household and code-compliant from day one.",
  },
  {
    title: "Repair",
    description:
      "No hot water, strange noises, or rusty water? We diagnose the cause and fix it without pushing a full replacement you don't need.",
  },
  {
    title: "Replacement",
    description:
      "Tank past 10 years or leaking? We remove the old unit and install a new one, often same-day.",
  },
];

export default function WaterHeatersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-pipe-gradient">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1632320392754-d22a72bdab21?q=80&w=1800&auto=format&fit=crop"
            alt="Water heater tank"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Reveal>
            <span className="font-display text-xs font-bold uppercase tracking-widest text-amber">
              Water Heaters
            </span>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-white sm:text-5xl">
              Hot water you can count on
            </h1>
            <p className="mt-4 max-w-xl text-white/80">
              Installation, repair and replacement for tank and tankless
              systems, with financing available across {CITY_PROVINCE}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Install / Repair / Replace */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PATHS.map((path, i) => (
            <Reveal key={path.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-navy/10 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-navy">
                  {path.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                  {path.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PipeDivider label="Tank vs. Tankless" />

      {/* Comparison table */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-extrabold text-navy">
            Tank vs. tankless
          </h2>
          <p className="mt-2 text-slate-ink">
            Not sure which fits your household? Here&apos;s how they compare.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="mt-10 overflow-hidden rounded-2xl border border-navy/10">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-navy text-white">
                <th className="px-4 py-3 font-display font-bold sm:px-6">Feature</th>
                <th className="px-4 py-3 font-display font-bold sm:px-6">Tank</th>
                <th className="px-4 py-3 font-display font-bold sm:px-6">Tankless</th>
              </tr>
            </thead>
            <tbody>
              {TANK_VS_TANKLESS.map((row, i) => (
                <tr
                  key={row.feature}
                  className={i % 2 === 0 ? "bg-white" : "bg-mist"}
                >
                  <td className="px-4 py-3 font-medium text-navy sm:px-6">
                    {row.feature}
                  </td>
                  <td className="px-4 py-3 text-slate-ink sm:px-6">{row.tank}</td>
                  <td className="px-4 py-3 text-slate-ink sm:px-6">{row.tankless}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* Financing */}
      <section className="bg-navy py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <FiDollarSign className="mx-auto h-10 w-10 text-amber" />
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white">
              Financing options available
            </h2>
            <p className="mt-3 text-white/75">
              A new water heater is a real cost — we offer flexible
              installment plans in CAD so an emergency replacement
              doesn&apos;t have to be a financial emergency too.
            </p>
            <ul className="mx-auto mt-6 inline-flex flex-col gap-2 text-left">
              {["No-interest plans on approved credit", "Same-day approval in most cases", "Transparent CAD pricing, no surprise fees"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2 text-white/85">
                    <FiCheck className="h-4 w-4 shrink-0 text-amber" />
                    {item}
                  </li>
                )
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Brand badges */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-slate-ink">
            We install trusted brands
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            {WATER_HEATER_BRANDS.map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-navy/10 bg-white px-6 py-3 font-display text-sm font-bold text-navy shadow-sm"
              >
                {brand}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <PipeDivider label="Get Started" flip />

      {/* Free estimate form */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-10">
          <EstimateForm heading="Get a Free Water Heater Estimate" />
        </Reveal>
      </section>
    </>
  );
}
