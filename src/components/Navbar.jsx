import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiPhone, FiMapPin, FiArrowRight } from "react-icons/fi";
import { IoPerson } from "react-icons/io5";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Our Doctors", path: "/doctors" },
  { name: "Hospital", path: "/hospital" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
          scrolled ? "shadow-[0_10px_40px_rgba(7,60,66,0.12)]" : ""
        }`}
      >
        {/* ================= TOP INFORMATION BAR ================= */}
        <div
          className={`hidden overflow-hidden bg-[#073C42] transition-all duration-500 lg:block ${
            scrolled ? "h-0 opacity-0" : "h-10 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 text-xs font-medium text-white/75">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#D9681E]" />

              <span>Compassionate Care • Professional Mental Healthcare</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="tel:02422222414"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <FiPhone className="text-[#F4A261]" />
                Call for Appointment
              </a>

              <span className="flex items-center gap-2">
                <FiMapPin className="text-[#F4A261]" />
                Shrirampur, Maharashtra
              </span>
            </div>
          </div>
        </div>

        {/* ================= MAIN NAVBAR ================= */}
        <div className="border-b border-[#073C42]/10 bg-white/95 backdrop-blur-xl">
          <div
            className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 lg:px-8 ${
              scrolled ? "h-[72px]" : "h-[82px]"
            }`}
          >
            {/* ================= BRAND ================= */}
            <Link
              to="/"
              onClick={closeMenu}
              className="group flex items-center gap-3"
            >
              <div
                className={`relative shrink-0 overflow-hidden rounded-full transition-all duration-500 ${
                  scrolled ? "h-11 w-11" : "h-14 w-14"
                }`}
              >
                <img
                  src="/images/unde-logo.png"
                  alt="UNDE Hospital"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h1 className="font-modern text-lg font-extrabold tracking-tight text-[#073C42] sm:text-xl">
                  UNDE HOSPITAL
                </h1>

                <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.22em] text-[#D9681E]">
                  Mental Health Care
                </p>
              </div>
            </Link>

            {/* ================= DESKTOP NAVIGATION ================= */}
            <nav className="hidden h-full items-center gap-7 xl:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative flex h-full items-center text-sm font-semibold transition ${
                      isActive
                        ? "text-[#D9681E]"
                        : "text-[#31585b] hover:text-[#073C42]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}

                      {isActive && (
                        <motion.span
                          layoutId="activeNav"
                          className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#D9681E]"
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* ================= RIGHT SIDE ================= */}
            <div className="flex items-center gap-2">
              {/* Staff Login */}
              {/* Patient / Staff Profile */}
              <Link
                to="/staff-login"
                className="group hidden items-center hover:text-white justify-center rounded-full border border-[#073C42]/15 p-3 text-xl transition duration-300 hover:border-[#073C42] hover:bg-[#073C42] lg:flex"
                aria-label="Hospital Staff Login"
                title="Login"
              >
                <span className="transition duration-300  group-hover:scale-110">
                  <IoPerson />
                </span>
              </Link>

              {/* Appointment Button */}
              <Link
                to="/contact"
                className="group hidden items-center gap-3 bg-[#073C42] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#D9681E] md:flex"
              >
                <span className="hidden 2xl:inline">Book Appointment</span>

                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                  <FiArrowRight className="transition group-hover:translate-x-0.5" />
                </span>
              </Link>

              {/* ================= MOBILE MENU BUTTON ================= */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex h-11 w-11 items-center justify-center border border-[#073C42]/15 text-xl text-[#073C42] transition hover:bg-[#073C42] hover:text-white xl:hidden"
                aria-label="Toggle navigation"
              >
                {menuOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-[60] flex min-h-screen flex-col bg-[#073C42] px-6 pt-7 text-white"
          >
            {/* ================= MOBILE HEADER ================= */}
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={closeMenu}
                className="flex items-center gap-3"
              >
                <div className="h-12 w-12 overflow-hidden rounded-full bg-white">
                  <img
                    src="/images/unde-logo.png"
                    alt="UNDE Hospital"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h2 className="font-bold">UNDE HOSPITAL</h2>

                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#F4A261]">
                    Mental Health Care
                  </p>
                </div>
              </Link>

              <button
                onClick={closeMenu}
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-xl"
                aria-label="Close navigation"
              >
                <FiX />
              </button>
            </div>

            {/* ================= MOBILE NAVIGATION ================= */}
            <nav className="mt-12 flex flex-1 flex-col">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.1 + index * 0.07,
                  }}
                >
                  <NavLink
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-white/10 py-4 text-xl font-semibold transition ${
                        isActive ? "text-[#F4A261]" : "text-white"
                      }`
                    }
                  >
                    {link.name}

                    <FiArrowRight className="text-[#D9681E]" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            {/* ================= MOBILE CTA ================= */}
            <div className="space-y-3 border-t border-white/10 py-7">
              {/* Staff Login */}
              {/* Staff Login */}
              <Link
                to="/staff-login"
                onClick={closeMenu}
                className="flex items-center justify-center gap-3 border border-white/20 px-5 py-4 font-bold text-white transition hover:bg-white hover:text-[#073C42]"
              >
                <span className="text-xl">
                  {" "}
                  <IoPerson />
                </span>
                Hospital Staff Login
              </Link>

              {/* Appointment */}
              <Link
                to="/contact"
                onClick={closeMenu}
                className="flex items-center justify-center gap-3 bg-[#D9681E] px-5 py-5 font-bold text-white"
              >
                Book an Appointment
                <FiArrowRight />
              </Link>

              <p className="pt-2 text-center text-sm text-white/50">
                Compassion • Care • Recovery
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
