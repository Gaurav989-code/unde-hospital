import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiHeart,
  FiShield,
  FiUsers,
  FiCheck,
} from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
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

/*
  Replace these details with REAL hospital doctors.
  Add images inside:
  public/images/doctors/
*/

const doctors = [
  {
    name: "Dr. Sunil Unde ",
    role: "Consultant Psychiatrist ",
    image: "/images/doctors/doctor-1.jpg",
    speciality: "M.D.(Psychiatrist) Mental Healthcare",
    experience: "Experienced Medical Professional",
  },
  {
    name: "Dr. Deepa Unde",
    role: "Medical Professional",
    image: "/images/doctors/doctor-2.avif",
    speciality: "B.A.M.S  Patient Care",
    experience: "Professional Healthcare Support",
  },
];

const Doctors = () => {
  return (
    <main className="overflow-hidden bg-[#f4f8f7]">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#073c42] px-5 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-5 h-[350px] w-[350px] rounded-full border border-[#f2a36a]/20" />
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

            <span className="text-[#f2a36a]">Our Team</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]"
          >
            Our Medical Team
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Dedicated People.
            <span className="block text-[#f2a36a]">Compassionate Care.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/60"
          >
            Meet the professionals and healthcare team dedicated to supporting
            patients and their families at UNDE Hospital.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-8 lg:grid-cols-[1fr_0.8fr]"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d9681e]" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                  The People Behind Our Care
                </span>
              </div>

              <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
                Professional Support
                <span className="block text-[#d9681e]">
                  With a Human Touch.
                </span>
              </h2>
            </div>

            <p className="self-end leading-relaxed text-[#63777a]">
              Our healthcare approach is supported by dedicated professionals
              who focus on respectful communication, appropriate care and the
              wellbeing of every individual.
            </p>
          </motion.div>

          {/* ================= DOCTOR CARDS ================= */}
          <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-2">
            {doctors.map((doctor, index) => (
              <motion.article
                key={`${doctor.name}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-sm transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* Image */}
                <div className="relative aspect-[2/3] overflow-hidden bg-[#dce7e5]">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#073c42]/80 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                  {/* Number */}
                  <span className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xs font-bold text-[#073c42] backdrop-blur">
                    0{index + 1}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d9681e]">
                    {doctor.role}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-[#073c42]">
                    {doctor.name}
                  </h3>

                  <div className="mt-6 border-t border-[#073c42]/10 pt-5">
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="text-xs text-[#829093]">Qualification</p>

                        <p className="mt-1 font-semibold text-[#456468]">
                          {doctor.speciality}
                        </p>
                      </div>

                      <FiArrowUpRight className="text-xl text-[#d9681e] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CARE TEAM ================= */}
      <section className="bg-white px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                Working Together
              </p>

              <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
                More Than
                <span className="block text-[#d9681e]">Just Treatment.</span>
              </h2>

              <p className="mt-7 leading-relaxed text-[#63777a]">
                Quality healthcare is a team effort. Our approach brings
                together professional care, communication, guidance and
                continued support.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Respectful patient communication",
                  "Professional and supportive care",
                  "Guidance for patients and families",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm font-medium text-[#456468]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#073c42] text-[#f2a36a]">
                      <FiCheck />
                    </span>

                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: FiHeart,
                  title: "Compassion",
                  text: "Care delivered with empathy and understanding.",
                },
                {
                  icon: FiShield,
                  title: "Respect",
                  text: "Every individual is treated with dignity.",
                },
                {
                  icon: FiUsers,
                  title: "Support",
                  text: "Guidance for patients and their families.",
                },
                {
                  icon: FiHeart,
                  title: "Care",
                  text: "Focused on wellbeing throughout the journey.",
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
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="group rounded-[1.5rem] bg-[#f4f8f7] p-7 transition duration-500 hover:-translate-y-2 hover:bg-[#073c42]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#073c42] text-[#f2a36a] transition group-hover:bg-[#d9681e] group-hover:text-white">
                      <Icon />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[#073c42] transition group-hover:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#708386] transition group-hover:text-white/60">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#073c42] px-7 py-14 text-center sm:px-12 sm:py-20"
        >
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

          <FiHeart className="relative mx-auto text-4xl text-[#f2a36a]" />

          <h2 className="relative mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
            Need Professional
            <span className="block text-[#f2a36a]">Healthcare Support?</span>
          </h2>

          <p className="relative mx-auto mt-6 max-w-xl leading-relaxed text-white/60">
            Contact UNDE Hospital to learn more about our team, available
            services and appointment options.
          </p>

          <Link
            to="/contact"
            className="group relative mt-9 inline-flex items-center gap-3 rounded-full bg-[#d9681e] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:rotate-1"
          >
            Contact Us
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#073c42] transition group-hover:translate-x-1 group-hover:rotate-45">
              <FiArrowRight />
            </span>
          </Link>
        </motion.div>
      </section>
    </main>
  );
};

export default Doctors;
