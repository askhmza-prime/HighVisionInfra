"use client";

import {
  FormEvent,
  Suspense,
  useEffect,
  useState,
} from "react";

import {
  ArrowRight,
  CalendarDays,
  Mail,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";

import { useSearchParams } from "next/navigation";
import { PROJECTS_DATA } from "@/data/projects";

/* =====================================================
   SHARED UTILITIES
===================================================== */

function getLocalDate(): string {
  const now = new Date();
  const local = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  );

  return local.toISOString().slice(0, 10);
}

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-gray-900 outline-none transition focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/10";

const barInput =
  "h-[52px] w-full rounded-md border border-gold/25 bg-white/[0.03] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/55 focus:border-gold focus:bg-white/[0.06]";

const barIcon =
  "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold";

/* =====================================================
   FULL BOOKING FORM
===================================================== */

function BookingFormInner() {
  const searchParams = useSearchParams();

  const projectFromUrl = searchParams.get("project") ?? "";

  const [submitted, setSubmitted] = useState(false);
  const [project, setProject] = useState(projectFromUrl);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setProject(projectFromUrl);
  }, [projectFromUrl]);

  useEffect(() => {
    setMinDate(getLocalDate());
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-card sm:p-12"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
          ✓
        </div>

        <h2 className="mt-6 text-2xl font-bold text-brand-emerald">
          Request Received
        </h2>

        <p className="mx-auto mt-3 max-w-lg leading-7 text-gray-500">
          Thank you for your interest. This frontend prototype
          has recorded your submission state. Our actual lead
          storage and confirmation system will be connected
          separately.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 rounded-xl bg-brand-gold px-6 py-3 font-semibold text-white transition hover:bg-brand-goldHover"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-card sm:p-8">
      <h2 className="text-2xl font-bold text-brand-emerald">
        Site Visit Details
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Fill in the details below and our team can contact you.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6"
      >
        <div className="grid gap-6 md:grid-cols-2">

          {/* Name */}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </span>

            <div className="relative">
              <User className="absolute left-3 top-3.5 h-5 w-5 text-brand-gold" />

              <input
                required
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                className={inputClass}
              />
            </div>
          </label>

          {/* Phone */}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Mobile Number
            </span>

            <div className="relative">
              <Phone className="absolute left-3 top-3.5 h-5 w-5 text-brand-gold" />

              <input
                required
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                pattern="[+0-9 ]{10,15}"
                title="Enter a valid mobile number"
                placeholder="+91"
                className={inputClass}
              />
            </div>
          </label>

          {/* Email */}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </span>

            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-brand-gold" />

              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </label>

          {/* Project */}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Preferred Project
            </span>

            <select
              required
              name="project"
              value={project}
              onChange={(event) => setProject(event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-brand-gold"
            >
              <option value="">Select a project</option>

              {PROJECTS_DATA.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>

          {/* Date */}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Preferred Date
            </span>

            <div className="relative">
              <CalendarDays className="absolute left-3 top-3.5 h-5 w-5 text-brand-gold" />

              <input
                required
                name="date"
                type="date"
                min={minDate || undefined}
                className={inputClass}
              />
            </div>
          </label>

          {/* Time */}
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-700">
              Preferred Time
            </span>

            <input
              required
              name="time"
              type="time"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-brand-gold"
            />
          </label>

        </div>

        {/* Message */}
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-700">
            Message
          </span>

          <textarea
            name="message"
            rows={4}
            placeholder="Anything you'd like us to know?"
            className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-brand-gold"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-xl bg-brand-gold px-6 py-4 font-semibold text-white transition hover:bg-brand-goldHover"
        >
          Request Site Visit
        </button>

        <p className="text-center text-xs text-gray-400">
          Secure frontend form • Lead storage will be connected separately.
        </p>
      </form>
    </div>
  );
}

/* =====================================================
   BOOKING FORM EXPORT WITH SUSPENSE
===================================================== */

export default function BookingForm() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[400px] animate-pulse rounded-3xl bg-gray-100" />
      }
    >
      <BookingFormInner />
    </Suspense>
  );
}

/* =====================================================
   INLINE BOOKING BAR (HOMEPAGE)
===================================================== */

export function InlineBookingBar() {
  const [submitted, setSubmitted] = useState(false);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(getLocalDate());
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(true);
    setDate("");
  }

  return (
    <div className="gold-frame relative px-5 pb-6 pt-7 sm:px-8 lg:pt-9">

      <h2 className="font-display text-2xl font-medium text-white sm:text-[1.7rem]">
        <span className="text-gold-light">
          Book Your Site Visit
        </span>{" "}
        in 30 Seconds
      </h2>

      {submitted ? (
        <div
          role="status"
          className="mt-5 flex flex-col gap-3 rounded-lg border border-gold/30 bg-gold/10 px-4 py-4 text-sm text-white sm:flex-row sm:items-center"
        >
          <ShieldCheck className="h-5 w-5 shrink-0 text-gold" />

          <span>
            Thank you. Your request has been received in
            this frontend prototype.
          </span>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-left font-semibold text-gold underline-offset-4 hover:underline sm:ml-auto"
          >
            Book another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-5 grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-4"
        >

          {/* Name */}
          <label className="relative block">
            <span className="sr-only">Your Name</span>

            <User className={barIcon} />

            <input
              required
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your Name"
              className={barInput}
            />
          </label>

          {/* Phone */}
          <label className="relative block">
            <span className="sr-only">Mobile Number</span>

            <Phone className={barIcon} />

            <input
              required
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              pattern="[+0-9 ]{10,15}"
              title="Enter a valid mobile number"
              placeholder="Mobile Number"
              className={barInput}
            />
          </label>

          {/* Date */}
          <label className="relative block">
            <span className="sr-only">Preferred Date</span>

            <CalendarDays className={barIcon} />

            <input
              required
              name="date"
              type="date"
              min={minDate || undefined}
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className={`${barInput} [color-scheme:dark]`}
            />
          </label>

          {/* Submit */}
          <button
            type="submit"
            className="btn-gold h-[52px] w-full px-8 lg:w-auto"
          >
            <span>Schedule Visit</span>
            <ArrowRight className="h-4 w-4" />
          </button>

        </form>
      )}

      <ul className="mt-5 flex flex-col items-center justify-center gap-2 text-xs text-white/70 sm:flex-row sm:gap-8">
        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-gold" />
          Our expert will contact you to confirm your visit.
        </li>

        <li className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-gold" />
          100% Secure &amp; Confidential
        </li>
      </ul>
    </div>
  );
}
