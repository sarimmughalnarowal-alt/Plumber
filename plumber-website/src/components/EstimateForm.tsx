"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  email: "",
  service: "Drain Cleaning",
  message: "",
};

const SERVICE_OPTIONS = [
  "Drain Cleaning",
  "Water Heater Installation / Repair",
  "Leak Detection",
  "Fixture Installation",
  "General Plumbing Repair",
  "Emergency Service",
];

export default function EstimateForm({ heading = "Request a Free Estimate" }: { heading?: string }) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) {
      next.phone = "Please enter a phone number.";
    } else if (!/^[\d\s()+\-.]{7,}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) next.message = "Tell us a bit about the issue.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl bg-navy/5 p-10 text-center"
      >
        <FiCheckCircle className="h-12 w-12 text-amber" />
        <h3 className="mt-4 font-display text-xl font-bold text-navy">
          Request received
        </h3>
        <p className="mt-2 max-w-sm text-sm text-slate-ink">
          Thanks, {form.name.split(" ")[0]}. A member of our team will call
          you back shortly to confirm details and schedule your estimate.
        </p>
        <button
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmitted(false);
          }}
          className="mt-6 font-display text-sm font-bold text-navy underline underline-offset-4 hover:text-amber-dark"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <h3 className="font-display text-xl font-bold text-navy">{heading}</h3>

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-navy">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-amber"
          placeholder="Jane Smith"
        />
        {errors.name && <p className="mt-1 text-xs text-emergency">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-navy">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-amber"
            placeholder="(555) 123-4567"
          />
          {errors.phone && <p className="mt-1 text-xs text-emergency">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-navy">
            Email (optional)
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-amber"
            placeholder="jane@example.ca"
          />
          {errors.email && <p className="mt-1 text-xs text-emergency">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-1 block text-sm font-medium text-navy">
          Service Needed
        </label>
        <select
          id="service"
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-amber"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-navy">
          Tell us about the issue
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none focus:border-amber"
          placeholder="A few details help us send the right technician."
        />
        {errors.message && <p className="mt-1 text-xs text-emergency">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-navy px-6 py-3.5 font-display text-sm font-bold text-white transition-transform hover:scale-[1.02] hover:bg-navy-mid active:scale-95 sm:w-auto"
      >
        Send My Request
      </button>
    </form>
  );
}
