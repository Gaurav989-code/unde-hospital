import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPhone,
  FiMapPin,
  FiClock,
  FiHeart,
  FiSend,
  FiCheckCircle,
  FiNavigation,
} from "react-icons/fi";

const PHONE = "02422222414";
const MOBILE = "919822427570";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // UI only for now.
    // Later we can connect this to the offline-first hospital system.
    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-[#f4f8f7]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#073c42] px-5 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />

        <div className="absolute -right-5 -top-5 h-[350px] w-[350px] rounded-full border border-[#f2a36a]/20" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#d9681e]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
            <Link
              to="/"
              className="text-white/50 transition hover:text-[#f2a36a]"
            >
              Home
            </Link>

            <span className="h-1 w-1 rounded-full bg-[#f2a36a]" />

            <span className="text-[#f2a36a]">Contact</span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]"
          >
            Get In Touch
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-5 max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            We're Here to
            <span className="block text-[#f2a36a]">Help You.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/60"
          >
            Contact UNDE Hospital for appointments, information and professional
            mental healthcare support.
          </motion.p>
        </div>
      </section>

      {/* ================= CONTACT CARDS ================= */}
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* LANDLINE */}
          <a
            href={`tel:${PHONE}`}
            className="group rounded-[1.75rem] bg-[#073c42] p-7 text-white transition duration-500 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2a36a] text-xl text-[#073c42] transition group-hover:rotate-6">
              <FiPhone />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#f2a36a]">
              Hospital Phone
            </p>

            <h3 className="mt-3 text-xl font-bold">02422 222 414</h3>

            <div className="mt-5 flex items-center gap-2 text-sm text-white/60">
              Call Hospital
              <FiArrowRight className="transition group-hover:translate-x-2" />
            </div>
          </a>

          {/* MOBILE */}
          <a
            href={`tel:+${MOBILE}`}
            className="group rounded-[1.75rem] bg-[#d9681e] p-7 text-white transition duration-500 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-xl text-[#073c42] transition group-hover:rotate-6">
              <FiPhone />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
              Mobile Number
            </p>

            <h3 className="mt-3 text-xl font-bold">+91 98224 27570</h3>

            <div className="mt-5 flex items-center gap-2 text-sm text-white/75">
              Call Now
              <FiArrowRight className="transition group-hover:translate-x-2" />
            </div>
          </a>

          {/* ADDRESS */}
          <div className="rounded-[1.75rem] bg-white p-7 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073c42] text-xl text-[#f2a36a]">
              <FiMapPin />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#d9681e]">
              Visit Us
            </p>

            <h3 className="mt-3 text-base font-bold leading-relaxed text-[#073c42]">
              Opposite Ganpati Mandir,
              <br />
              Near State Transport Bus Stand,
              <br />
              Subhash Colony, Gulshan Chowk,
              <br />
              Shrirampur, Maharashtra 413709
            </h3>
          </div>
        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
      <section className="px-5 pb-12 lg:px-8 lg:pb-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d9681e]" />

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                Find Us
              </p>
            </div>

            <h2 className="mt-4 font-display text-4xl font-bold text-[#073c42] sm:text-5xl">
              Visit UNDE
              <span className="text-[#d9681e]"> Hospital.</span>
            </h2>

            <p className="mt-4 max-w-2xl leading-relaxed text-[#63777a]">
              Located opposite Ganpati Mandir near the State Transport Bus Stand
              in Shrirampur.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[2rem] bg-[#073c42] p-3 shadow-xl"
          >
            <div className="relative overflow-hidden rounded-[1.5rem]">
              {/* GOOGLE MAP */}
              <iframe
                title="UNDE Hospital Location"
                src="https://www.google.com/maps?q=Unde%20Hospital%20Shrirampur%20Maharashtra&output=embed"
                className="h-[380px] w-full border-0 sm:h-[500px] lg:h-[580px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Location Card */}
              <div className="absolute bottom-5 left-5 right-5 max-w-md rounded-2xl bg-white/95 p-5 shadow-xl backdrop-blur sm:left-7 sm:right-auto">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#073c42] text-[#f2a36a]">
                    <FiMapPin className="text-xl" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#073c42]">
                      UNDE Hospital
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-[#63777a]">
                      Opposite Ganpati Mandir, Gulshan Chowk, Shrirampur,
                      Maharashtra 413709
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* OPEN MAP BUTTON */}
          <div className="mt-6 flex justify-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Unde+Hospital+Shrirampur+Maharashtra"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-[#073c42] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#d9681e]"
            >
              Open in Google Maps
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2a36a] text-[#073c42] transition group-hover:translate-x-1">
                <FiNavigation />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= APPOINTMENT ================= */}
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] bg-[#073c42] p-8 text-white sm:p-12"
          >
            <FiHeart className="text-4xl text-[#f2a36a]" />

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
              Appointment
            </p>

            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Request Your
              <span className="block text-[#f2a36a]">Appointment.</span>
            </h2>

            <p className="mt-6 leading-relaxed text-white/60">
              Send us your details and appointment request. Our team can contact
              you regarding availability.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <FiPhone className="text-[#f2a36a]" />

                <div>
                  <p className="text-xs text-white/50">Hospital Phone</p>
                  <p className="mt-1 font-bold">02422 222 414</p>
                </div>
              </a>

              <a
                href={`tel:+${MOBILE}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
              >
                <FiPhone className="text-[#f2a36a]" />

                <div>
                  <p className="text-xs text-white/50">Mobile Number</p>
                  <p className="mt-1 font-bold">+91 98224 27570</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] bg-white p-7 shadow-sm sm:p-10"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
              Appointment Request
            </p>

            <h2 className="mt-5 font-display text-3xl font-bold text-[#073c42] sm:text-4xl">
              Tell Us How
              <span className="block text-[#d9681e]">We Can Help.</span>
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-[#f4f8f7] p-8 text-center">
                <FiCheckCircle className="mx-auto text-4xl text-[#d9681e]" />

                <h3 className="mt-4 text-xl font-bold text-[#073c42]">
                  Request Received
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#63777a]">
                  Thank you for contacting UNDE Hospital.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-bold text-[#d9681e]"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <input
                  type="text"
                  placeholder="Patient Name"
                  required
                  className="w-full rounded-xl border border-[#073c42]/10 bg-[#f4f8f7] px-5 py-4 text-sm text-[#073c42] outline-none transition focus:border-[#d9681e]"
                />

                <input
                  type="tel"
                  placeholder="Mobile Number"
                  required
                  className="w-full rounded-xl border border-[#073c42]/10 bg-[#f4f8f7] px-5 py-4 text-sm text-[#073c42] outline-none transition focus:border-[#d9681e]"
                />

                <select
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-[#073c42]/10 bg-[#f4f8f7] px-5 py-4 text-sm text-[#63777a] outline-none transition focus:border-[#d9681e]"
                >
                  <option value="" disabled>
                    Select Service
                  </option>

                  <option>Psychiatric Consultation</option>
                  <option>Mental Health Support</option>
                  <option>Counselling</option>
                  <option>Hospital Consultation</option>
                  <option>Other</option>
                </select>

                <textarea
                  rows="4"
                  placeholder="Tell us how we can help (optional)"
                  className="w-full resize-none rounded-xl border border-[#073c42]/10 bg-[#f4f8f7] px-5 py-4 text-sm text-[#073c42] outline-none transition focus:border-[#d9681e]"
                />

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#073c42] px-6 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#d9681e]"
                >
                  Send Appointment Request
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2a36a] text-[#073c42] transition group-hover:translate-x-1 group-hover:rotate-45">
                    <FiSend />
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ================= VISIT INFO ================= */}
      <section className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073c42] text-xl text-[#f2a36a]">
              <FiClock />
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
              Hospital Information
            </p>

            <h2 className="mt-5 font-display text-4xl font-bold text-[#073c42]">
              Plan Your
              <span className="block text-[#d9681e]">Visit.</span>
            </h2>
          </div>

          <div className="rounded-[2rem] bg-[#f4f8f7] p-7 sm:p-10">
            <p className="leading-relaxed text-[#63777a]">
              Please contact UNDE Hospital directly for appointment
              availability, consultation information and other hospital-related
              enquiries.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#073c42] px-6 py-3 font-bold text-white transition hover:bg-[#d9681e]"
              >
                <FiPhone />
                02422 222 414
              </a>

              <a
                href={`tel:+${MOBILE}`}
                className="inline-flex items-center justify-center gap-3 rounded-full border border-[#073c42]/10 px-6 py-3 font-bold text-[#073c42] transition hover:border-[#d9681e] hover:text-[#d9681e]"
              >
                <FiPhone />
                +91 98224 27570
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#073c42] px-7 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <FiHeart className="relative mx-auto text-4xl text-[#f2a36a]" />

          <h2 className="relative mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
            Your Wellbeing
            <span className="block text-[#f2a36a]">Matters to Us.</span>
          </h2>

          <p className="relative mx-auto mt-6 max-w-xl leading-relaxed text-white/60">
            Contact UNDE Hospital for information, appointments and healthcare
            support.
          </p>

          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#d9681e] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1"
            >
              Call Hospital
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#073c42]">
                <FiPhone />
              </span>
            </a>

            <a
              href={`tel:+${MOBILE}`}
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#073c42]"
            >
              Call Mobile
              <FiPhone />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
