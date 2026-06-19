import type { Metadata } from "next";
import { FiPhone, FiMail, FiClock, FiAlertCircle } from "react-icons/fi";
import Reveal from "@/components/Reveal";
import EstimateForm from "@/components/EstimateForm";
import { BUSINESS_NAME, CITY_PROVINCE, PHONE, PHONE_TEL, EMAIL, BUSINESS_HOURS } from "@/lib/business";

export const metadata: Metadata = {
  title: `Contact Us | ${BUSINESS_NAME}`,
  description: `Request a free estimate or reach our 24/7 emergency line in ${CITY_PROVINCE}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-pipe-gradient py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="font-display text-xs font-bold uppercase tracking-widest text-amber">
              Contact
            </span>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-white sm:text-5xl">
              Let&apos;s get it fixed
            </h1>
            <p className="mt-4 max-w-xl text-white/80">
              Send us a few details and we&apos;ll follow up to schedule your
              free estimate, or call the line below for anything urgent.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          {/* Form */}
          <Reveal direction="left" className="lg:col-span-3">
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-10">
              <EstimateForm />
            </div>
          </Reveal>

          {/* Sidebar */}
          <Reveal direction="right" className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-emergency p-6 text-white">
              <div className="flex items-center gap-2">
                <FiAlertCircle className="h-5 w-5" />
                <h3 className="font-display text-base font-bold">
                  Emergency Line
                </h3>
              </div>
              <p className="mt-2 text-sm text-white/90">
                Active flooding or no heat? Skip the form and call us
                directly, 24/7.
              </p>
              <a
                href={`tel:${PHONE_TEL}`}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm font-bold text-emergency"
              >
                <FiPhone className="h-4 w-4" />
                {PHONE}
              </a>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6">
              <h3 className="font-display text-base font-bold text-navy">
                Direct Contact
              </h3>
              <ul className="mt-3 space-y-3 text-sm text-slate-ink">
                <li className="flex items-center gap-2">
                  <FiPhone className="h-4 w-4 text-amber-dark" />
                  <a href={`tel:${PHONE_TEL}`} className="hover:text-navy">
                    {PHONE}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <FiMail className="h-4 w-4 text-amber-dark" />
                  <a href={`mailto:${EMAIL}`} className="hover:text-navy">
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-white p-6">
              <div className="flex items-center gap-2">
                <FiClock className="h-4 w-4 text-amber-dark" />
                <h3 className="font-display text-base font-bold text-navy">
                  Business Hours
                </h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-ink">
                {BUSINESS_HOURS.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="font-medium text-navy">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Map placeholder */}
        <Reveal delay={0.1} className="mt-12 overflow-hidden rounded-2xl border border-navy/10 shadow-sm">
          <iframe
            title={`${BUSINESS_NAME} service area map`}
            src="https://www.google.com/maps?q=Canada&output=embed"
            width="100%"
            height="380"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </section>
    </>
  );
}
