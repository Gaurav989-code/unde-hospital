import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiHeart,
  FiShield,
  FiUsers,
  FiHome,
  FiImage,
  FiPhone,
} from "react-icons/fi";

const facilities = [
  {
    icon: FiHeart,
    title: "Compassionate Care",
    text: "A supportive environment focused on patient wellbeing and respectful care.",
  },
  {
    icon: FiShield,
    title: "Professional Support",
    text: "Dedicated medical guidance with a focus on individual patient needs.",
  },
  {
    icon: FiUsers,
    title: "Patient & Family Support",
    text: "Supporting patients and families throughout their healthcare journey.",
  },
  {
    icon: FiHome,
    title: "Comfortable Environment",
    text: "A welcoming hospital environment designed for comfort and care.",
  },
];

const galleryImages = [
  {
    image: "/images/gallery/hospital-1.jpg",
    title: "UNDE Hospital",
    size: "large",
  },
  {
    image: "/images/gallery/hospital-2.jpg",
    title: "Hospital Facilities",
  },
  {
    image: "/images/gallery/hospital-3.jpg",
    title: "Patient Care",
  },
  {
    image: "/images/gallery/hospital-4.jpg",
    title: "Our Environment",
  },
  {
    image: "/images/gallery/hospital-5.jpg",
    title: "Hospital परिसर",
  },
  {
    image: "/images/hospital-interior.jpg",
    title: "Inside UNDE Hospital",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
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

const Hospital = () => {
  return (
    <main className="overflow-hidden bg-[#f4f8f7]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#073c42] px-5 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44">
        {/* Decorative shapes */}
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />

        <div className="absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#d9681e]/10 blur-[120px]" />

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="relative mx-auto max-w-7xl"
        >
          {/* Breadcrumb */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]"
          >
            <Link
              to="/"
              className="text-white/50 transition hover:text-[#f2a36a]"
            >
              Home
            </Link>

            <span className="h-1 w-1 rounded-full bg-[#f2a36a]" />

            <span className="text-[#f2a36a]">Hospital</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]"
          >
            UNDE Hospital
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            A Safe Space for
            <span className="block text-[#f2a36a]">Healing & Care.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/60"
          >
            A supportive healthcare environment focused on compassionate care,
            professional guidance and patient wellbeing.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#d9681e] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:rotate-1"
            >
              Book Appointment
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073c42] transition duration-300 group-hover:translate-x-1 group-hover:rotate-45">
                <FiArrowRight />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ================= ABOUT HOSPITAL ================= */}
      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[2rem] bg-[#073c42] p-3">
              <img
                src="/images/gallery/hospital-1.jpg"
                alt="UNDE Hospital"
                className="h-[420px] w-full rounded-[1.5rem] object-cover sm:h-[520px]"
              />
            </div>

            {/* Floating Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-10 -right-3 hidden w-[45%] overflow-hidden rounded-[1.5rem] border-8 border-[#f4f8f7] shadow-2xl sm:block"
            >
              <img
                src="/images/hospital-interior.jpg"
                alt="Inside UNDE Hospital"
                className="aspect-square w-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#d9681e]" />

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                About Our Hospital
              </p>
            </div>

            <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
              Care in a
              <span className="block text-[#d9681e]">
                Supportive Environment.
              </span>
            </h2>

            <p className="mt-7 leading-relaxed text-[#63777a]">
              UNDE Hospital provides a welcoming and supportive environment
              where patient wellbeing is at the center of care.
            </p>

            <p className="mt-4 leading-relaxed text-[#63777a]">
              Our approach focuses on professional healthcare support,
              compassionate communication and respect for every individual.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Patient-focused healthcare approach",
                "Professional and compassionate support",
                "Comfortable hospital environment",
                "Support for patients and families",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-[#456468]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#073c42] text-[#f2a36a]">
                    <FiCheck />
                  </span>

                  {item}
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#073c42] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#d9681e]"
            >
              Contact Us
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f2a36a] text-[#073c42] transition group-hover:translate-x-1">
                <FiArrowRight />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <section className="bg-white px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
              Our Facilities
            </p>

            <h2 className="mt-6 font-display text-4xl font-bold text-[#073c42] sm:text-5xl">
              Designed for
              <span className="block text-[#d9681e]">Better Care.</span>
            </h2>

            <p className="mt-6 leading-relaxed text-[#63777a]">
              A thoughtful environment designed to support patients throughout
              their healthcare journey.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;

              return (
                <motion.div
                  key={facility.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="group rounded-[1.75rem] bg-[#f4f8f7] p-7 transition duration-500 hover:-translate-y-3 hover:bg-[#073c42] hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073c42] text-xl text-[#f2a36a] transition duration-500 group-hover:rotate-6 group-hover:bg-[#d9681e] group-hover:text-white">
                    <Icon />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#073c42] transition group-hover:text-white">
                    {facility.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#708386] transition group-hover:text-white/65">
                    {facility.text}
                  </p>

                  <FiArrowUpRight className="mt-6 text-xl text-[#d9681e] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <FiImage className="text-[#d9681e]" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                  Hospital Gallery
                </p>
              </div>

              <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
                A Look Inside
                <span className="block text-[#d9681e]">Our Hospital.</span>
              </h2>
            </div>

            <p className="max-w-md leading-relaxed text-[#63777a]">
              Explore the environment and facilities of UNDE Hospital.
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {galleryImages.map((item, index) => (
              <motion.div
                key={item.image}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.06,
                }}
                className={`group relative overflow-hidden rounded-[1.5rem] bg-[#073c42] ${
                  index === 0
                    ? "col-span-2 row-span-2 min-h-[420px]"
                    : "min-h-[200px]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#073c42]/80 via-transparent to-transparent opacity-60 transition duration-500 group-hover:opacity-90" />

                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-bold text-white">{item.title}</p>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073c42]">
                    <FiArrowUpRight />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CARE APPROACH ================= */}
      <section className="bg-[#073c42] px-5 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
              Our Approach
            </p>

            <h2 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Healthcare With
              <span className="block text-[#f2a36a]">Understanding.</span>
            </h2>

            <p className="mt-7 max-w-xl leading-relaxed text-white/60">
              We believe that a supportive healthcare environment plays an
              important role in the wellbeing of patients and their families.
            </p>

            <Link
              to="/contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#d9681e] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:rotate-1"
            >
              Book Appointment
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#073c42] transition group-hover:translate-x-1 group-hover:rotate-45">
                <FiArrowRight />
              </span>
            </Link>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] border border-white/10" />

            <div className="relative overflow-hidden rounded-[2rem]">
              <img
                src="/images/gallery/hospital-4.jpg"
                alt="UNDE Hospital Care"
                className="h-[400px] w-full object-cover sm:h-[500px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#073c42]/70 to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl bg-white/10 p-5 backdrop-blur">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f2a36a] text-[#073c42]">
                    <FiHeart />
                  </div>

                  <div>
                    <p className="font-bold text-white">Patient First</p>

                    <p className="mt-1 text-sm text-white/60">
                      Care, respect and wellbeing at every step.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Hospital;
