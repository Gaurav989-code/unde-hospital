import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiShield,
  FiUsers,
  FiTarget,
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

const About = () => {
  return (
    <main className="overflow-hidden bg-[#f4f8f7]">
      {/* ================= PAGE HERO ================= */}
      <section className="relative overflow-hidden bg-[#073c42] px-5 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44">
        {/* Decorations */}
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-10 h-[350px] w-[350px] rounded-full border border-[#f2a36a]/20" />
        <div className="absolute bottom-[-250px] left-[-150px] h-[500px] w-[500px] rounded-full bg-[#d9681e]/10 blur-[120px]" />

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

            <span className="text-[#f2a36a]">About Us</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]"
          >
            About UNDE Hospital
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-4xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Care Beyond
            <span className="block text-[#f2a36a]">Treatment.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/60"
          >
            A supportive environment where professional mental healthcare,
            compassion and understanding come together.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="relative px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
          {/* Image */}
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
                className="h-[420px] w-full rounded-[1.3rem] object-cover sm:h-[540px]"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -right-3 rounded-2xl bg-[#d9681e] p-6 text-white shadow-2xl sm:-right-7"
            >
              <FiHeart className="text-2xl" />

              <p className="mt-4 text-sm font-bold">
                Care with
                <br />
                Compassion
              </p>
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

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
                Who We Are
              </span>
            </div>

            <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
              A Place Where
              <span className="block text-[#d9681e]">Healing Begins.</span>
            </h2>

            <p className="mt-7 leading-relaxed text-[#63777a]">
              UNDE Hospital is committed to providing professional mental
              healthcare in a safe, respectful and supportive environment. We
              believe that every individual deserves to be treated with dignity,
              understanding and compassion.
            </p>

            <p className="mt-5 leading-relaxed text-[#63777a]">
              Our approach focuses on appropriate care, guidance and continued
              support for individuals and their families throughout their
              journey towards improved wellbeing.
            </p>

            {/* Checklist */}
            <div className="mt-8 space-y-4">
              {[
                "Professional mental healthcare support",
                "Respectful and compassionate approach",
                "Guidance for patients and families",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#073c42] text-sm text-[#f2a36a]">
                    <FiCheck />
                  </span>

                  <span className="text-sm font-medium text-[#456468]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="bg-white px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
              What Guides Us
            </p>

            <h2 className="mt-5 font-display text-4xl font-bold text-[#073c42] sm:text-5xl">
              Our Approach to
              <span className="block text-[#d9681e]">Better Care.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FiHeart,
                title: "Compassion",
                text: "Treating every individual with empathy and understanding.",
              },
              {
                icon: FiShield,
                title: "Respect",
                text: "Providing care with dignity and confidentiality.",
              },
              {
                icon: FiUsers,
                title: "Support",
                text: "Supporting patients and families throughout their journey.",
              },
              {
                icon: FiTarget,
                title: "Recovery",
                text: "Focused on improving wellbeing through appropriate care.",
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
                    delay: index * 0.1,
                  }}
                  className="group rounded-[1.5rem] border border-[#073c42]/10 bg-[#f4f8f7] p-7 transition duration-500 hover:-translate-y-2 hover:border-[#d9681e]/30 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073c42] text-xl text-[#f2a36a] transition duration-500 group-hover:rotate-6 group-hover:bg-[#d9681e] group-hover:text-white">
                    <Icon />
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-[#073c42]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#708386]">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-[#f4f8f7] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#073c42] p-8 text-center sm:p-14 lg:p-20">
          <FiHeart className="mx-auto text-4xl text-[#f2a36a]" />

          <h2 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl">
            Here for You.
            <span className="block text-[#f2a36a]">When You Need Support.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/60">
            Reach out to UNDE Hospital to learn more about our healthcare
            services and available appointment options.
          </p>

          <Link
            to="/contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#d9681e] px-7 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:rotate-1"
          >
            Contact UNDE Hospital
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#073c42] transition group-hover:translate-x-1 group-hover:rotate-45">
              <FiArrowRight />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
