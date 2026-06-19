"use client";

import { motion } from "framer-motion";
import { FiDroplet, FiThermometer, FiSearch, FiTool, FiWrench } from "react-icons/fi";
import Link from "next/link";
import type { Service } from "@/lib/content";

const ICONS: Record<Service["icon"], React.ElementType> = {
  drain: FiDroplet,
  heater: FiThermometer,
  leak: FiSearch,
  fixture: FiTool,
  repair: FiWrench,
};

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.icon];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy transition-colors group-hover:bg-amber group-hover:text-navy">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold text-navy">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-ink">
        {service.description}
      </p>
      <Link
        href="/contact"
        className="mt-5 inline-flex w-fit items-center gap-1 font-display text-sm font-bold text-navy transition-colors group-hover:text-amber-dark"
      >
        Request a Quote
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </motion.div>
  );
}
