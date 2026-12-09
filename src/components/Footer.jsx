import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowRight,
  FiHeart,
} from "react-icons/fi";

const Footer = () => {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Doctors", path: "/doctors" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#f4f8f7] px-4 pb-4 pt-16 sm:px-6 sm:pb-6 lg:px-8 lg:pt-24">
      <div className="mx-auto max-w-7xl">
        {/* ================= TOP CTA ================= */}
        <div className="relative overflow-hidden rounded-[2rem] bg-[#d9681e] px-6 py-10 text-white sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:px-14">
          {/* Decorative circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/20" />
          <div className="absolute -bottom-28 right-20 h-64 w-64 rounded-full bg-[#073c42]/10" />

          <div className="relative max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              UNDE Hospital
            </p>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Your wellbeing matters.
              <span className="block text-[#073c42]">
                Let's take the next step together.
              </span>
            </h2>
          </div>

          <Link
            to="/contact"
            className="group relative mt-7 inline-flex items-center gap-4 rounded-full bg-[#073c42] px-6 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:rotate-1 hover:shadow-xl lg:mt-0"
          >
            Book Appointment
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073c42] transition duration-300 group-hover:translate-x-1 group-hover:rotate-45">
              <FiArrowRight />
            </span>
          </Link>
        </div>

        {/* ================= MAIN FOOTER ================= */}
        <div className="mt-5 overflow-hidden rounded-[2rem] bg-[#073c42] text-white">
          <div className="grid gap-12 px-6 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:px-14 lg:py-16">
            {/* BRAND */}
            <div>
              <Link to="/" className="group inline-flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-white/20 bg-white p-1">
                  <img
                    src="/images/unde-logo.png"
                    alt="UNDE Hospital"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight">
                    UNDE
                    <span className="ml-2 text-[#f2a36a]">HOSPITAL</span>
                  </h2>

                  <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-[#f2a36a]">
                    Mental Health Care
                  </p>
                </div>
              </Link>

              <p className="mt-7 max-w-md text-sm leading-relaxed text-white/55">
                Professional mental healthcare delivered with compassion,
                understanding and respect for every individual and family.
              </p>

              <div className="mt-7 border-l-2 border-[#f2a36a] pl-4">
                <p className="text-sm font-medium leading-relaxed text-white/80">
                  “A supportive space for care, healing and recovery.”
                </p>
              </div>
            </div>

            {/* NAVIGATION */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f2a36a]">
                Explore
              </p>

              <nav className="mt-6 flex flex-col items-start gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#d9681e] transition-transform duration-300 group-hover:scale-150" />

                    {link.name}

                    <FiArrowUpRight className="ml-1 text-xs opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* CONTACT */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f2a36a]">
                Contact
              </p>

              <div className="mt-6 space-y-3">
                {/* Phone */}
                <a
                  href="tel:+919822427570"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#f2a36a]/40 hover:bg-white/[0.09]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f2a36a] text-lg text-[#073c42]">
                    <FiPhone />
                  </span>

                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Call Us
                    </span>

                    <span className="mt-1 block text-sm font-semibold text-white">
                      +91 98224 27570
                    </span>
                  </span>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@undehospital.com"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#f2a36a]/40 hover:bg-white/[0.09]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-[#f2a36a]">
                    <FiMail />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Email Us
                    </span>

                    <span className="mt-1 block truncate text-sm font-semibold text-white">
                      info@undehospital.com
                    </span>
                  </span>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg text-[#f2a36a]">
                    <FiMapPin />
                  </span>

                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Visit Us
                    </span>

                    <span className="mt-1 block text-sm leading-relaxed text-white/70">
                      Opp. Ganpati Mandir,
                      <br />
                      Subash Colony, Shrirampur,
                      <br />
                      Dist. Ahilyanagar, Maharashtra
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= BOTTOM BAR ================= */}
          <div className="border-t border-white/10 px-6 py-6 sm:px-10 lg:px-14">
            <div className="flex flex-col gap-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
              {/* Copyright */}
              <p className="text-xs text-white/40">
                © {new Date().getFullYear()} UNDE Hospital.
                <span className="ml-1">All rights reserved.</span>
              </p>

              {/* Policies + Developer Credit */}
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-white/40 sm:justify-end">
                <Link
                  to="/privacy-policy"
                  className="transition hover:text-[#f2a36a]"
                >
                  Privacy Policy
                </Link>

                <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />

                <Link to="/terms" className="transition hover:text-[#f2a36a]">
                  Terms & Conditions
                </Link>

                <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />

                {/* Developer Credit */}
                <span className="flex flex-wrap items-center justify-center gap-1.5">
                  Crafted with
                  <FiHeart className="text-red-400" />
                  by
                  <a
                    href="https://gtech-solutions.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white transition-colors duration-300 hover:text-[#f2a36a]"
                  >
                    GTech Solutions Pvt Ltd
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
