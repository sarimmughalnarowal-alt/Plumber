"use client";

import { motion } from "framer-motion";
import { FiPhone, FiAlertTriangle } from "react-icons/fi";
import { PHONE, PHONE_TEL } from "@/lib/business";

export default function EmergencyBanner({
  sticky = false,
}: {
  sticky?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${
        sticky ? "sticky bottom-0 z-40" : ""
      } w-full bg-emergency text-white`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <FiAlertTriangle className="hidden h-6 w-6 shrink-0 sm:block" />
          <p className="font-display text-sm font-bold sm:text-base">
            Burst pipe or flooding right now? We answer 24/7, every day of the
            year.
          </p>
        </div>
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-sm font-bold text-emergency shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <FiPhone className="h-4 w-4" />
          Call {PHONE} Now
        </a>
      </div>
    </motion.div>
  );
}
