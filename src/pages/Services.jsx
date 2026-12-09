import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiShield,
  FiUsers,
  FiActivity,
  FiMessageCircle,
  FiHome,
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
      staggerChildren: 0.1,
    },
  },
};

const services = [
  {
    number: "01",
    icon: FiHeart,
    title: "Psychiatric Care",
    shortText:
      "Professional support focused on mental health assessment, treatment and ongoing care.",
    description:
      "Our approach focuses on understanding each individual's needs and providing appropriate professional guidance and support.",
    features: [
      "Professional assessment",
      "Individual care planning",
      "Ongoing support",
    ],
  },
  {
    number: "02",
    icon: FiShield,
    title: "De-addiction Care",
    shortText:
      "Structured support for individuals working towards recovery and improved wellbeing.",
    description:
      "A supportive environment designed to help individuals and families navigate the recovery journey with appropriate professional care.",
    features: ["Supportive care", "Recovery guidance", "Family involvement"],
  },
  {
    number: "03",
    icon: FiMessageCircle,
    title: "Counselling",
    shortText:
      "A confidential and supportive space to discuss challenges and improve wellbeing.",
    description:
      "Our counselling approach provides individuals with professional guidance in a respectful and understanding environment.",
    features: [
      "Confidential support",
      "Individual guidance",
      "Emotional wellbeing",
    ],
  },
  {
    number: "04",
    icon: FiHome,
    title: "Inpatient Care",
    shortText:
      "A safe and supportive hospital environment for individuals requiring continued care.",
    description:
      "Our inpatient environment focuses on comfort, professional support and appropriate care throughout the treatment journey.",
    features: [
      "Supportive environment",
      "Continued care",
      "Professional monitoring",
    ],
  },
  {
    number: "05",
    icon: FiUsers,
    title: "Family Therapy",
    shortText:
      "Guidance and support designed to help families better understand and navigate challenges together.",
    description:
      "We believe families can play an important role in the wellbeing and recovery journey of their loved ones.",
    features: [
      "Family guidance",
      "Improved communication",
      "Continued support",
    ],
  },
  {
    number: "06",
    icon: FiActivity,
    title: "Stress Management",
    shortText:
      "Support and guidance focused on managing stress and improving everyday wellbeing.",
    description:
      "Our team helps individuals understand stress-related challenges and develop healthier approaches to managing them.",
    features: [
      "Wellbeing guidance",
      "Healthy coping approaches",
      "Ongoing support",
    ],
  },
];

const Services = () => {
  return (
    <main className="overflow-hidden bg-[#f4f8f7]">
      {/* ================= PAGE HERO ================= */}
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

            <span className="text-[#f2a36a]">Services</span>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 text-xs font-bold uppercase tracking-[0.25em] text-[#f2a36a]"
          >
            How We Can Help
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-5xl font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl"
          >
            Care Designed
            <span className="block text-[#f2a36a]">Around People.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/60"
          >
            Explore the healthcare services and professional support available
            at UNDE Hospital.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= SERVICES INTRO ================= */}
      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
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
                Our Services
              </span>
            </div>

            <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[#073c42] sm:text-5xl">
              Support for Different
              <span className="block text-[#d9681e]">Healthcare Needs.</span>
            </h2>

            <p className="mt-6 leading-relaxed text-[#63777a]">
              Our services are designed to provide professional guidance,
              appropriate care and continued support in a respectful and
              supportive environment.
            </p>
          </motion.div>

          {/* ================= SERVICE GRID ================= */}
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-[#073c42]/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#d9681e]/30 hover:shadow-2xl"
                >
                  {/* Number */}
                  <span className="absolute -right-2 -top-6 font-display text-8xl font-bold text-[#073c42]/[0.04]">
                    {service.number}
                  </span>

                  {/* Icon */}
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#073c42] text-xl text-[#f2a36a] transition duration-500 group-hover:rotate-6 group-hover:bg-[#d9681e] group-hover:text-white">
                    <Icon />
                  </div>

                  <h3 className="relative mt-8 text-2xl font-bold text-[#073c42]">
                    {service.title}
                  </h3>

                  <p className="relative mt-4 text-sm leading-relaxed text-[#708386]">
                    {service.shortText}
                  </p>

                  <div className="relative mt-7 flex items-center gap-2 text-sm font-bold text-[#d9681e]">
                    <span>Explore Service</span>

                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= DETAILED SERVICES ================= */}
      <section className="bg-white px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d9681e]">
              Comprehensive Support
            </p>

            <h2 className="mt-5 font-display text-4xl font-bold text-[#073c42] sm:text-5xl">
              Understanding Our
              <span className="block text-[#d9681e]">Care Approach.</span>
            </h2>
          </div>

          <div className="mt-16 space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className={`grid items-center gap-8 overflow-hidden rounded-[2rem] border border-[#073c42]/10 p-6 sm:p-10 lg:grid-cols-2 lg:p-12 ${
                    index % 2 === 0 ? "bg-[#f4f8f7]" : "bg-[#073c42]"
                  }`}
                >
                  {/* Service information */}
                  <div className={index % 2 === 0 ? "" : "lg:order-2"}>
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl ${
                          index % 2 === 0
                            ? "bg-[#073c42] text-[#f2a36a]"
                            : "bg-[#f2a36a] text-[#073c42]"
                        }`}
                      >
                        <Icon />
                      </span>

                      <span
                        className={`text-xs font-bold uppercase tracking-[0.25em] ${
                          index % 2 === 0 ? "text-[#d9681e]" : "text-[#f2a36a]"
                        }`}
                      >
                        Service {service.number}
                      </span>
                    </div>

                    <h3
                      className={`mt-8 font-display text-3xl font-bold sm:text-4xl ${
                        index % 2 === 0 ? "text-[#073c42]" : "text-white"
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-5 leading-relaxed ${
                        index % 2 === 0 ? "text-[#63777a]" : "text-white/60"
                      }`}
                    >
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="mt-7 space-y-3">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className={`flex items-center gap-3 text-sm font-medium ${
                            index % 2 === 0 ? "text-[#456468]" : "text-white/75"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                              index % 2 === 0
                                ? "bg-[#073c42] text-[#f2a36a]"
                                : "bg-white/10 text-[#f2a36a]"
                            }`}
                          >
                            <FiCheck />
                          </span>

                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual panel */}
                  <div
                    className={`relative min-h-[260px] overflow-hidden rounded-[1.5rem] ${
                      index % 2 === 0 ? "bg-[#073c42]" : "bg-white/[0.06]"
                    }`}
                  >
                    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
                    <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#d9681e]/10 blur-[80px]" />

                    <div className="relative flex h-full min-h-[260px] flex-col justify-between p-8">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl text-2xl ${
                          index % 2 === 0
                            ? "bg-[#f2a36a] text-[#073c42]"
                            : "bg-[#d9681e] text-white"
                        }`}
                      >
                        <Icon />
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">
                          UNDE Hospital
                        </span>

                        <h4 className="mt-3 text-2xl font-bold text-white">
                          Professional care,
                          <br />
                          compassionate support.
                        </h4>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
            Looking for
            <span className="block text-[#f2a36a]">Professional Support?</span>
          </h2>

          <p className="relative mx-auto mt-6 max-w-xl leading-relaxed text-white/60">
            Contact UNDE Hospital to learn more about our available services and
            appointment options.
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

export default Services;
