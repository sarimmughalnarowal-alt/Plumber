import Link from "next/link";
import { FiPhone, FiMail, FiMapPin, FiShield } from "react-icons/fi";
import {
  BUSINESS_NAME,
  CITY_PROVINCE,
  PHONE,
  PHONE_TEL,
  EMAIL,
  SERVICE_AREAS,
  NAV_LINKS,
} from "@/lib/business";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              {BUSINESS_NAME}
            </h3>
            <p className="mt-3 text-sm leading-relaxed">
              Licensed, insured plumbing for {CITY_PROVINCE}. On call 24/7 for
              emergencies, on time for everything else.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                <FiShield className="h-3 w-3 text-amber" /> Licensed &amp; Insured
              </span>
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                <FiShield className="h-3 w-3 text-amber" /> WSIB Covered
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-amber">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <FiPhone className="h-4 w-4 shrink-0 text-amber" />
                <a href={`tel:${PHONE_TEL}`} className="hover:text-amber">
                  {PHONE}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FiMail className="h-4 w-4 shrink-0 text-amber" />
                <a href={`mailto:${EMAIL}`} className="hover:text-amber">
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <span>{CITY_PROVINCE}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
              Service Areas
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-1 text-sm">
              {SERVICE_AREAS.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights
            reserved.
          </p>
          <p>Licence #{"{{LICENCE_NUMBER}}"} &middot; Proudly Canadian</p>
        </div>
      </div>
    </footer>
  );
}
