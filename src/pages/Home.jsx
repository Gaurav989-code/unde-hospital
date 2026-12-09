import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiHeart,
  FiShield,
  FiUsers,
  FiActivity,
  FiMessageCircle,
  FiHome,
  FiZap,
  FiSmile,
  FiTrendingUp,
  FiImage,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiPhone,
} from "react-icons/fi";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const Home = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      src: "/images/gallery/hospital-1.jpg",
      title: "Hospital Reception",
      category: "Our Facility",
    },
    {
      src: "/images/gallery/hospital-2.jpg",
      title: "Comfortable Waiting Area",
      category: "Patient Care",
    },
    {
      src: "/images/gallery/hospital-3.jpg",
      title: "Hospital Environment",
      category: "Our Facility",
    },
    {
      src: "/images/gallery/hospital-4.jpg",
      title: "Care & Support",
      category: "UNDE Hospital",
    },
    {
      src: "/images/gallery/hospital-5.jpg",
      title: "Professional Healthcare",
      category: "Our Team",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#f7faf8]">
      {/* ================= HERO ================= */}
      <section className="relative min-h-screen overflow-hidden bg-[#eef5f2] pt-28 lg:pt-32">
        {/* Background Shapes */}
        <div className="absolute inset-0">
          <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#0b5c62]/10 blur-[120px]" />

          <div className="absolute right-[-150px] top-[-100px] h-[600px] w-[600px] rounded-full bg-[#d9681e]/10 blur-[140px]" />

          {/* Decorative lines */}
          <div className="absolute left-[8%] top-[20%] h-32 w-32 rounded-full border border-[#0b5c62]/10" />

          <div className="absolute bottom-[10%] right-[8%] h-52 w-52 rounded-full border border-[#d9681e]/10" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          {/* LEFT CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-3 border border-[#0b5c62]/10 bg-white px-4 py-2 shadow-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#d9681e]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b5c62]">
                Professional Mental Healthcare
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="max-w-3xl font-display text-5xl font-bold leading-[1.03] tracking-tight text-[#073c42] sm:text-6xl lg:text-7xl"
            >
              Your Mind Deserves
              <span className="relative mt-2 block italic text-[#d9681e]">
                Care & Understanding.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#496568] sm:text-lg"
            >
              At UNDE Hospital, we provide professional mental healthcare with
              compassion, understanding and dedicated support for individuals
              and families.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/contact"
                className="group flex items-center justify-center gap-3 bg-[#073c42] px-7 py-4 rounded-2xl font-bold text-white shadow-xl shadow-[#073c42]/15 transition hover:-translate-y-1 hover:bg-[#d9681e]"
              >
                <FiCalendar />
                Book an Appointment
                <FiArrowRight className="transition group-hover:translate-x-1" />
              </Link>

              <Link
                to="/services"
                className="group flex items-center justify-center gap-3 border rounded-2xl border-[#073c42]/15 bg-white px-7 py-4 font-bold text-[#073c42] transition hover:border-[#073c42] hover:bg-[#073c42] hover:text-white"
              >
                Explore Our Services
                <FiArrowRight className="transition group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Trust Points */}
            <motion.div
              variants={fadeUp}
              className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
            >
              <div className="flex items-center gap-3 bg-white/70 p-4 backdrop-blur">
                <FiHeart className="text-xl text-[#d9681e]" />

                <span className="text-sm font-bold text-[#073c42]">
                  Compassionate Care
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white/70 p-4 backdrop-blur">
                <FiShield className="text-xl text-[#0b5c62]" />

                <span className="text-sm font-bold text-[#073c42]">
                  Professional Support
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white/70 p-4 backdrop-blur">
                <FiUsers className="text-xl text-[#d9681e]" />

                <span className="text-sm font-bold text-[#073c42]">
                  Family Guidance
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Decorative circle */}
            <div className="absolute right-0 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full border border-[#073c42]/10 sm:h-[560px] sm:w-[560px]" />

            {/* Main Image Area */}
            <div className="relative w-full max-w-[520px]">
              {/* Main Card */}
              <div className="relative overflow-hidden bg-[#073c42] p-3 shadow-2xl">
                <div className="relative min-h-[480px] overflow-hidden sm:min-h-[560px]">
                  {/* Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0b6a70] via-[#073c42] to-[#04282c]" />

                  {/* Logo */}
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="h-52 w-52 overflow-hidden rounded-full bg-[#0b5c62] shadow-2xl sm:h-64 sm:w-64">
                      <img
                        src="/images/unde-logo.png"
                        alt="UNDE Hospital"
                        className="h-full w-full scale-110 object-cover"
                      />
                    </div>
                  </motion.div>

                  {/* Bottom Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#04282c] via-[#04282c]/90 to-transparent p-7 pt-24">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f2a36a]">
                      UNDE Hospital
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-white">
                      Mental Health Care
                    </h2>

                    <div className="mt-5 h-px w-full bg-white/15" />

                    <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
                      A supportive environment focused on professional care,
                      recovery and wellbeing.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Appointment Card */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-3 top-[15%] z-20 bg-white p-4 shadow-xl sm:-left-10 sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d9681e]/10 text-[#d9681e]">
                    <FiCalendar />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Appointment
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#073c42]">
                      Book Your Visit
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Care Card */}
              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-6 -right-2 z-20 hidden bg-[#d9681e] p-5 text-white shadow-xl sm:block"
              >
                <FiHeart className="mb-4 text-2xl" />

                <p className="text-xs font-semibold text-white/70">
                  Our Promise
                </p>

                <p className="mt-1 font-bold">Care with Compassion</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#073c42] via-[#d9681e] to-[#073c42]" />
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="relative overflow-hidden bg-white px-5 py-24 lg:px-8 lg:py-32">
        {/* Background decoration */}
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#073c42]/5 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#d9681e]/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
          {/* LEFT SIDE - VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative overflow-hidden bg-[#073c42] p-3">
              <img
                src="/images/hospital-interior.jpg"
                alt="UNDE Hospital Interior"
                className="h-[420px] w-full object-cover sm:h-[560px]"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#073c42]/70 via-transparent to-transparent" />

              {/* Image label */}
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
                  A Safe Environment
                </p>

                <h3 className="mt-3 max-w-sm font-display text-3xl font-bold text-white sm:text-4xl">
                  A Place for Healing, Hope & Recovery.
                </h3>
              </div>
            </div>

            {/* Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.7,
              }}
              className="absolute -bottom-8 -right-3 bg-[#d9681e] p-6 text-white shadow-2xl sm:-right-8 sm:p-8"
            >
              <p className="font-display text-4xl font-bold sm:text-5xl">
                Care
              </p>

              <p className="mt-2 max-w-[150px] text-sm leading-relaxed text-white/80">
                Focused on your wellbeing and recovery.
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE - CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Section label */}
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#d9681e]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#d9681e]">
                About UNDE Hospital
              </span>
            </div>

            <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
              Professional Care.
              <br />
              <span className="text-[#d9681e]">Compassionate Support.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[#5d7477] sm:text-lg">
              UNDE Hospital is dedicated to providing professional mental
              healthcare in a supportive and respectful environment. We believe
              every individual deserves understanding, dignity and access to
              appropriate care.
            </p>

            <p className="mt-5 max-w-xl leading-relaxed text-[#6b8083]">
              Our approach focuses on professional treatment, counselling,
              family support and guidance throughout the journey towards
              improved mental wellbeing.
            </p>

            {/* Features */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: FiHeart,
                  title: "Compassionate Care",
                  text: "Supportive and respectful care.",
                },
                {
                  icon: FiShield,
                  title: "Professional Support",
                  text: "Focused healthcare guidance.",
                },
                {
                  icon: FiUsers,
                  title: "Family Guidance",
                  text: "Support for patients and families.",
                },
                {
                  icon: FiArrowRight,
                  title: "Recovery Focus",
                  text: "Guidance throughout your journey.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group flex gap-4 border border-[#073c42]/10 bg-[#f7faf8] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d9681e]/30 hover:bg-white hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#073c42] text-lg text-white transition group-hover:bg-[#d9681e]">
                      <Icon />
                    </div>

                    <div>
                      <h4 className="font-bold text-[#073c42]">{item.title}</h4>

                      <p className="mt-1 text-sm leading-relaxed text-[#718487]">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-3 border-b-2 border-[#d9681e] pb-2 font-bold text-[#073c42] transition hover:text-[#d9681e]"
            >
              Learn More About Us
              <FiArrowRight className="transition group-hover:translate-x-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= PREMIUM SERVICES SECTION ================= */}
      <section className="relative overflow-hidden bg-[#f4f8f7] px-5 py-24 lg:px-8 lg:py-32">
        {/* Background Decorations */}
        <div className="absolute left-[-180px] top-[15%] h-[420px] w-[420px] rounded-full bg-[#073c42]/5 blur-[100px]" />
        <div className="absolute bottom-[-200px] right-[-150px] h-[500px] w-[500px] rounded-full bg-[#d9681e]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* ================= HEADER ================= */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d9681e]" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                  What We Care For
                </span>
              </div>

              <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] text-[#073c42] sm:text-5xl lg:text-6xl">
                Complete Care for
                <span className="block text-[#d9681e]">Mental Wellbeing.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-md text-base leading-relaxed text-[#63777a]"
            >
              Professional mental healthcare services designed around
              appropriate treatment, compassionate support and long-term
              wellbeing.
            </motion.p>
          </div>

          {/* ================= FEATURED SERVICES ================= */}
          <div className="mt-16 grid gap-5 lg:grid-cols-12">
            {/* Large Featured Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="group relative min-h-[420px] overflow-hidden rounded-[2rem] bg-[#073c42] p-8 sm:p-10 lg:col-span-7"
            >
              {/* Decorative circles */}
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#f2a36a]/30" />

              {/* Number */}
              <span className="absolute right-8 top-8 font-display text-7xl font-bold text-white/5 sm:text-9xl">
                01
              </span>

              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d9681e] text-3xl text-white shadow-lg shadow-[#d9681e]/30">
                    <FiActivity />
                  </div>

                  <p className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
                    Professional Support
                  </p>

                  <h3 className="mt-4 max-w-md font-display text-4xl font-bold text-white sm:text-5xl">
                    Psychiatric
                    <br />
                    Care & Treatment
                  </h3>

                  <p className="mt-6 max-w-lg leading-relaxed text-white/60">
                    Professional assessment, guidance and treatment for a wide
                    range of mental health concerns in a supportive environment.
                  </p>
                </div>

                <div className="mt-10 flex items-center gap-3 text-sm font-bold text-white">
                  <span className="h-px w-10 bg-[#f2a36a]" />
                  Compassion • Care • Recovery
                </div>
              </div>
            </motion.div>

            {/* Right Column */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {[
                {
                  icon: FiTrendingUp,
                  title: "De-addiction Care",
                  text: "Professional support focused on addiction treatment and recovery.",
                  number: "02",
                },
                {
                  icon: FiMessageCircle,
                  title: "Counselling & Guidance",
                  text: "Support for individuals and families throughout their journey.",
                  number: "03",
                },
              ].map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.div
                    key={service.number}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="group relative overflow-hidden rounded-[2rem] border border-[#073c42]/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl sm:p-8"
                  >
                    <span className="absolute right-7 top-5 text-5xl font-bold text-[#073c42]/5">
                      {service.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073c42]/5 text-2xl text-[#073c42] transition duration-500 group-hover:rotate-6 group-hover:bg-[#d9681e] group-hover:text-white">
                      <Icon />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-[#073c42]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#708386]">
                      {service.text}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#d9681e]">
                      Learn More
                      <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ================= SMALL SERVICE CARDS ================= */}
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: FiHome,
                title: "Inpatient Care",
                text: "Supportive residential mental healthcare.",
              },
              {
                icon: FiUsers,
                title: "Family Therapy",
                text: "Guidance and support for families.",
              },
              {
                icon: FiSmile,
                title: "Relaxation Therapy",
                text: "Techniques to support stress reduction.",
              },
              {
                icon: FiZap,
                title: "ECT Treatment",
                text: "Provided when clinically appropriate.",
              },
              {
                icon: FiHeart,
                title: "Stress Management",
                text: "Support for managing stress and wellbeing.",
              },
              {
                icon: FiShield,
                title: "Continued Support",
                text: "Ongoing guidance throughout recovery.",
              },
            ].map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                  }}
                  className="group rounded-[1.5rem] border border-[#073c42]/10 bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#d9681e]/30 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f4f8f7] text-xl text-[#d9681e] transition duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon />
                    </div>

                    <FiArrowRight className="text-[#073c42]/20 transition duration-300 group-hover:translate-x-1 group-hover:text-[#d9681e]" />
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-[#073c42]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#748588]">
                    {service.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* ================= PREMIUM CTA BUTTON ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-14 flex justify-center"
          >
            <Link
              to="/services"
              className="group relative inline-flex items-center justify-center"
            >
              {/* Tilted background layer */}
              <span className="absolute inset-0 rounded-full bg-[#d9681e] transition-transform duration-500 ease-out group-hover:rotate-3 group-hover:scale-105" />

              {/* Button */}
              <span className="relative flex items-center gap-4 rounded-full bg-[#073c42] px-8 py-4 text-sm font-bold text-white transition-all duration-500 group-hover:-translate-y-1 group-hover:-rotate-2 sm:px-10 sm:py-5">
                Explore All Services
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073c42] transition-all duration-500 group-hover:translate-x-2 group-hover:rotate-45">
                  <FiArrowRight />
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= HOSPITAL GALLERY ================= */}
      <section className="relative overflow-hidden bg-[#f4f8f7] px-5 py-24 lg:px-8 lg:py-32">
        {/* Decorative background */}
        <div className="absolute right-[-150px] top-[10%] h-[420px] w-[420px] rounded-full bg-[#073c42]/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* ================= HEADER ================= */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d9681e]" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                  Inside UNDE Hospital
                </span>
              </div>

              <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] text-[#073c42] sm:text-5xl lg:text-6xl">
                A Space Designed for
                <span className="block text-[#d9681e]">Care & Recovery.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="max-w-md"
            >
              <p className="leading-relaxed text-[#687d80]">
                Explore our hospital environment and facilities, created to
                provide a comfortable and supportive space for patients and
                their families.
              </p>
            </motion.div>
          </div>

          {/* ================= GALLERY GRID ================= */}
          <div className="mt-16 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => {
              const isLarge = index === 0;
              const isTall = index === 1;

              return (
                <motion.button
                  key={image.src}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className={`group relative overflow-hidden rounded-[1.5rem] text-left ${
                    isLarge
                      ? "sm:col-span-2 sm:row-span-2"
                      : isTall
                        ? "sm:row-span-2"
                        : ""
                  }`}
                >
                  {/* Image */}
                  <img
                    src={image.src}
                    alt={image.title}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#073c42]/90 via-[#073c42]/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

                  {/* Expand Icon */}
                  <div className="absolute right-5 top-5 flex h-11 w-11 translate-y-[-10px] items-center justify-center rounded-full bg-white/90 text-[#073c42] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <FiImage />
                  </div>

                  {/* Text */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="translate-y-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2a36a] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      {image.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-white">
                      {image.title}
                    </h3>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="relative overflow-hidden bg-[#073c42] px-5 py-24 lg:px-8 lg:py-32">
        {/* Background */}
        <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#d9681e]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            {/* ================= LEFT CONTENT ================= */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Label */}
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f2a36a]" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
                  Why Choose Us
                </span>
              </div>

              <h2 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                Care That Puts
                <span className="block text-[#f2a36a]">People First.</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
                At UNDE Hospital, our focus is on providing a supportive
                environment where professional healthcare and compassionate care
                come together.
              </p>

              <p className="mt-5 max-w-xl leading-relaxed text-white/45">
                We understand that every person's journey is different. Our
                approach focuses on appropriate guidance, treatment and
                continued support for patients and their families.
              </p>

              {/* Trust Quote */}
              <div className="mt-10 border-l-2 border-[#f2a36a] pl-6">
                <p className="font-display text-xl leading-relaxed text-white sm:text-2xl">
                  “A safe space where care, dignity and understanding come
                  together.”
                </p>
              </div>

              {/* CTA */}
              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#f2a36a] hover:bg-[#f2a36a] hover:text-[#073c42]"
              >
                Discover Our Approach
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2a36a] text-[#073c42] transition-transform duration-300 group-hover:translate-x-1">
                  <FiArrowRight />
                </span>
              </Link>
            </motion.div>

            {/* ================= RIGHT CARDS ================= */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {[
                {
                  icon: FiHeart,
                  title: "Compassionate Care",
                  text: "Every patient is treated with dignity, respect and understanding.",
                },
                {
                  icon: FiShield,
                  title: "Professional Support",
                  text: "Focused mental healthcare guidance from experienced professionals.",
                },
                {
                  icon: FiUsers,
                  title: "Family Involvement",
                  text: "Support and guidance designed for both patients and their families.",
                },
                {
                  icon: FiActivity,
                  title: "Focused Recovery",
                  text: "A supportive environment focused on wellbeing and recovery.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.15 + index * 0.1,
                      duration: 0.6,
                    }}
                    className="group relative min-h-[250px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#f2a36a]/50 hover:bg-white/[0.1]"
                  >
                    {/* Background Number */}
                    <span className="absolute -right-2 -top-6 text-8xl font-bold text-white/[0.03]">
                      0{index + 1}
                    </span>

                    <div className="relative">
                      {/* Icon */}
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2a36a] text-2xl text-[#073c42] transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon />
                      </div>

                      <h3 className="mt-8 text-xl font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-white/50">
                        {item.text}
                      </p>
                    </div>

                    {/* Bottom line */}
                    <div className="absolute bottom-0 left-7 right-7 h-px bg-white/10 transition-all duration-500 group-hover:bg-[#f2a36a]" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* ================= BOTTOM TRUST BAR ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-16 grid overflow-hidden rounded-[1.5rem] border border-white/10 sm:grid-cols-3"
          >
            {[
              "Professional Mental Healthcare",
              "Supportive Hospital Environment",
              "Care for Patients & Families",
            ].map((text, index) => (
              <div
                key={text}
                className={`flex items-center justify-center gap-3 px-6 py-6 text-center text-sm font-semibold text-white/70 ${
                  index !== 0
                    ? "border-t border-white/10 sm:border-l sm:border-t-0"
                    : ""
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[#f2a36a]" />
                {text}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= APPOINTMENT CTA ================= */}
      <section className="relative overflow-hidden bg-[#f4f8f7] px-5 py-24 lg:px-8 lg:py-32">
        {/* Background decoration */}
        <div className="absolute -left-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#073c42]/5 blur-[120px]" />
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#d9681e]/10 blur-[130px]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#073c42] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Decorative circles */}
          <div className="absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-[300px] w-[300px] rounded-full border border-[#f2a36a]/30" />
          <div className="absolute bottom-[-180px] left-[10%] h-[350px] w-[350px] rounded-full bg-[#d9681e]/10 blur-[100px]" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            {/* LEFT CONTENT */}
            <div>
              {/* Label */}
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#f2a36a]" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
                  We're Here to Help
                </span>
              </div>

              <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
                Take the First Step
                <span className="block text-[#f2a36a]">
                  Towards Better Wellbeing.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
                If you or someone you care about needs professional support, our
                team is here to help. Contact UNDE Hospital to learn more about
                available care and appointment options.
              </p>

              {/* Buttons */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                {/* Appointment */}
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center"
                >
                  <span className="absolute inset-0 rounded-full bg-[#f2a36a] transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105" />

                  <span className="relative flex items-center justify-center gap-3 rounded-full bg-[#d9681e] px-7 py-4 font-bold text-white transition duration-500 group-hover:-translate-y-1 group-hover:-rotate-2">
                    <FiCalendar />
                    Book an Appointment
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#073c42] transition duration-300 group-hover:translate-x-1 group-hover:rotate-45">
                      <FiArrowRight />
                    </span>
                  </span>
                </Link>

                {/* Call */}
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="group flex items-center justify-center gap-3 rounded-full border border-white/20 px-7 py-4 font-bold text-white transition duration-300 hover:border-[#f2a36a] hover:bg-white hover:text-[#073c42]"
                >
                  <FiPhone className="text-[#f2a36a] transition group-hover:scale-110" />
                  Call the Hospital
                </a>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative">
              {/* Main card */}
              <div className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f2a36a] text-2xl text-[#073c42]">
                    <FiHeart />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#f2a36a]">
                      Compassionate Care
                    </p>

                    <h3 className="mt-1 text-xl font-bold text-white">
                      You Don't Have To Face It Alone.
                    </h3>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    "Professional healthcare guidance",
                    "Support for individuals and families",
                    "A safe and respectful environment",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/65"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2a36a]/15 text-xs text-[#f2a36a]">
                        ✓
                      </span>

                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating mini card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-3 hidden rounded-2xl bg-white p-5 shadow-2xl sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#073c42] text-white">
                    <FiShield />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#829093]">
                      Our Priority
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#073c42]">
                      Your Wellbeing
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default Home;
