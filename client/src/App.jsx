import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";

import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Lazy-loaded public pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Doctors = lazy(() => import("./pages/Doctors"));
const Hospital = lazy(() => import("./pages/Hospital"));
const Contact = lazy(() => import("./pages/Contact"));

// Lazy-loaded staff pages
const StaffLogin = lazy(() => import("./pages/StaffLogin"));
const Dashboard = lazy(() => import("./pages/staff/Dashboard"));
const PatientRegistration = lazy(() => import("./pages/PatientRegistration"));
const Billing = lazy(() => import("./pages/Billing"));
const PatientSummary = lazy(() => import("./pages/PatientSummary"));

// Premium Page Loader
function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F3F8F7]">
      <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0B7775]/10 blur-[100px] sm:h-[500px] sm:w-[500px]" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-[#073C42]/10 border-t-[#D9681E] border-r-[#D9681E]/40" />

          <div className="absolute inset-3 animate-[spin_3s_linear_infinite_reverse] rounded-full border border-[#0B7775]/20 border-b-[#0B7775]" />

          <div className="absolute h-24 w-24 animate-pulse rounded-full bg-[#0B7775]/10 blur-xl sm:h-28 sm:w-28" />

          <img
            src="/images/unde-logo.png"
            alt="UNDE Hospital"
            className="relative z-10 h-24 w-24 animate-pulse object-contain sm:h-28 sm:w-28"
          />
        </div>

        <h2 className="mt-8 text-xl font-bold tracking-[0.2em] text-[#073C42] sm:text-2xl sm:tracking-[0.3em]">
          UNDE HOSPITAL
        </h2>

        <p className="mt-2 text-xs font-medium tracking-[0.18em] text-[#647C7B] sm:text-sm sm:tracking-[0.25em]">
          MENTAL HEALTH CARE
        </p>

        <div className="mt-10 h-[3px] w-40 overflow-hidden rounded-full bg-[#073C42]/10 sm:w-52">
          <div className="h-full w-1/2 animate-[loader_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-[#073C42] to-[#D9681E]" />
        </div>

        <p className="mt-4 animate-pulse text-[10px] font-semibold uppercase tracking-[0.25em] text-[#647C7B] sm:text-xs">
          Preparing your experience...
        </p>
      </div>

      <div className="absolute bottom-6 left-0 w-full px-4 text-center">
        <p className="text-[10px] tracking-wider text-[#073C42]/50 sm:text-xs">
          Your Health. Our Priority.
        </p>
      </div>
    </div>
  );
}

// Lenis Smooth Scroll
function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });

    let animationFrameId;

    const raf = (time) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  return children;
}

// Main App
function App() {
  const location = useLocation();

  const staffRoutes = [
    "/staff-login",
    "/staff/dashboard",
    "/patient-registration",
    "/staff/billing",
    "/staff/patient-summary",
  ];

  const hideWebsiteLayout = staffRoutes.includes(location.pathname);

  return (
    <SmoothScroll>
      <ScrollToTop />

      <div className="min-h-screen overflow-x-hidden">
        {!hideWebsiteLayout && <Navbar />}

        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Website */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/hospital" element={<Hospital />} />

            {/* Wardboy Login */}
            <Route path="/staff-login" element={<StaffLogin />} />

            {/* Protected Dashboard */}
            <Route
              path="/staff/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Patient Registration */}
            <Route
              path="/patient-registration"
              element={
                <ProtectedRoute>
                  <PatientRegistration />
                </ProtectedRoute>
              }
            />

            {/* Protected Billing */}
            <Route
              path="/staff/billing"
              element={
                <ProtectedRoute>
                  <Billing />
                </ProtectedRoute>
              }
            />

            {/* Protected Patient Summary */}
            <Route
              path="/staff/patient-summary"
              element={
                <ProtectedRoute>
                  <PatientSummary />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>

        {!hideWebsiteLayout && <Footer />}
      </div>
    </SmoothScroll>
  );
}

export default App;
