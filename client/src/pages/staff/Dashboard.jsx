import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUsers,
  FiUserPlus,
  FiCalendar,
  FiTrendingUp,
  FiSearch,
  FiPlus,
  FiRefreshCw,
  FiActivity,
  FiHome,
  FiArrowRight,
  FiFileText,
  FiChevronRight,
  FiClipboard,
} from "react-icons/fi";

import {
  getDashboardStats,
  getRecentPatients,
  searchPatients,
} from "../../services/dashboardService";

const statCards = [
  {
    title: "Total Patients",
    key: "totalPatients",
    icon: FiUsers,
    color: "bg-teal-50 text-teal-700",
  },
  {
    title: "Registered Today",
    key: "todayPatients",
    icon: FiUserPlus,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "This Month",
    key: "monthPatients",
    icon: FiCalendar,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Last 3 Months",
    key: "threeMonthsPatients",
    icon: FiTrendingUp,
    color: "bg-purple-50 text-purple-700",
  },
];

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTrendDate = (date, index, total) => {
  if (index === total - 1) return "Today";
  if (index === total - 2) return "Yesterday";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
};

export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({});
  const [trend, setTrend] = useState([]);
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const goToRegistration = () => {
    navigate("/patient-registration");
  };

  const goToBilling = () => {
    navigate("/staff/billing");
  };

  // Open the selected patient's registration form
  const goToPatientForm = (patient) => {
    navigate(`/patient-registration?patientId=${patient._id}`);
  };

  // Open the selected patient's summary
  const goToPatientSummary = (patient) => {
    navigate(`/staff/patient-summary?patientId=${patient._id}`);
  };

  const goHome = () => {
    navigate("/");
  };

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [statsData, patientsData] = await Promise.all([
        getDashboardStats(),
        getRecentPatients(),
      ]);

      setStats(statsData.stats || {});
      setTrend(statsData.registrationTrend || []);
      setPatients(patientsData.patients || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load dashboard data.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    const searchPatientsByName = async () => {
      try {
        if (!search.trim()) {
          const data = await getRecentPatients();
          setPatients(data.patients || []);
          return;
        }

        const data = await searchPatients(search.trim());
        setPatients(data.patients || []);
      } catch (err) {
        console.error("Patient search failed:", err);
      }
    };

    const timeout = setTimeout(searchPatientsByName, 350);

    return () => clearTimeout(timeout);
  }, [search]);

  const maxTrend = Math.max(...trend.map((item) => item.count), 1);

  return (
    <div className="min-h-screen bg-[#F3F8F7] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D9681E]">
              UNDE Hospital
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#073C42] sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Patient registration overview and daily activity.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={goHome}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#073C42] shadow-sm transition hover:bg-teal-100"
            >
              <FiHome size={18} />
              Home
            </button>

            <button
              onClick={loadDashboard}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 shadow-sm transition hover:bg-[#D9681E] hover:text-white"
            >
              <FiRefreshCw size={17} />
              Refresh
            </button>
          </div>
        </div>

        {/* New Patient Registration + Create New Bill */}
        <div className="space-y-4">
          <button
            onClick={goToRegistration}
            className="group relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#073C42] via-[#0B5A60] to-[#16817D] p-6 text-left text-white shadow-xl shadow-teal-900/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-9"
          >
            <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-4 -top-10 h-44 w-44 rounded-full bg-white/5 blur-2xl" />
            <div className="pointer-events-none absolute bottom-0 right-40 h-32 w-32 rounded-full bg-[#D9681E]/10 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D9681E] shadow-lg shadow-orange-900/20 transition group-hover:scale-110">
                  <FiUserPlus size={28} />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-100">
                  Patient Management
                </p>

                <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">
                  New Patient Registration
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-white/70 sm:text-base">
                  Register a new patient and complete their hospital
                  registration form.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-white px-6 py-4 font-bold text-[#073C42] shadow-lg transition group-hover:bg-[#D9681E] group-hover:text-white sm:px-8">
                <FiPlus size={24} />
                <span>Register Patient</span>
                <FiArrowRight
                  className="transition group-hover:translate-x-1"
                  size={20}
                />
              </div>
            </div>
          </button>

          {/* Create New Bill */}
          <button
            onClick={goToBilling}
            className="group relative flex w-full items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-r from-[#D9681E] via-[#E77B32] to-[#F4A261] p-5 text-left text-white shadow-lg shadow-orange-900/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-8 sm:py-6"
          >
            <div className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full border border-white/20" />
            <div className="pointer-events-none absolute right-20 top-0 h-32 w-32 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 transition group-hover:scale-110">
                <FiFileText size={25} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold sm:text-xl">
                  Create New Bill
                </h3>
                <p className="mt-1 text-xs text-white/80 sm:text-sm">
                  Generate patient cash memo and print hospital bill
                </p>
              </div>
            </div>

            <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#D9681E] transition group-hover:bg-[#073C42] group-hover:text-white">
              <FiArrowRight size={21} />
            </div>
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.key}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {item.title}
                  </p>

                  <div className={`rounded-xl p-3 ${item.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <h2 className="mt-5 text-3xl font-bold text-[#073C42]">
                  {loading ? "—" : (stats[item.key] ?? 0)}
                </h2>

                <p className="mt-2 text-xs text-gray-400">
                  Patient registrations
                </p>
              </div>
            );
          })}
        </div>

        {/* Registration Activity */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#073C42]">
                Registration Activity
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Daily patient registrations for the last 10 days, including
                today
              </p>
            </div>

            <div className="rounded-xl bg-teal-50 p-3 text-teal-700">
              <FiActivity size={22} />
            </div>
          </div>

          <div className="mt-8 flex h-52 items-end justify-between gap-2 sm:gap-4">
            {trend.map((item, index) => (
              <div
                key={item.date}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <span className="text-xs font-semibold text-gray-500">
                  {item.count}
                </span>

                <div className="flex h-36 w-full items-end justify-center">
                  <div
                    className={`w-full max-w-12 rounded-t-lg transition-all duration-500 ${
                      index === trend.length - 1
                        ? "bg-gradient-to-t from-[#D9681E] to-[#F4A261]"
                        : "bg-gradient-to-t from-[#073C42] to-[#2C8584]"
                    }`}
                    style={{
                      height: `${Math.max((item.count / maxTrend) * 100, 4)}%`,
                    }}
                    title={`${item.count} registrations`}
                  />
                </div>

                <span
                  className={`whitespace-nowrap text-[10px] sm:text-xs ${
                    index === trend.length - 1
                      ? "font-bold text-[#D9681E]"
                      : "text-gray-400"
                  }`}
                >
                  {formatTrendDate(item.date, index, trend.length)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D9681E]" />
            Today's Registration Activity
          </div>
        </div>

        {/* Recent Patients */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#073C42]">
                Recent Patients
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Open a patient's registration form or view their summary.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patient name..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#2C8584] focus:bg-white"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-gray-50">
                <tr className="text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4">Serial No.</th>
                  <th className="px-6 py-4">Patient Name</th>
                  <th className="px-6 py-4">Age</th>
                  <th className="px-6 py-4">Gender</th>
                  <th className="px-6 py-4">Registration Date</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {patients.map((patient) => (
                  <tr
                    key={patient._id}
                    className="transition hover:bg-teal-50/40"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-[#073C42]">
                      #{patient.serialNumber}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#073C42]">
                          <FiUsers size={18} />
                        </div>

                        <span className="text-sm font-semibold text-gray-700">
                          {patient.patientName}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.age}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {patient.gender}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {formatDate(patient.date)}
                    </td>

                    {/* Patient Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {/* Open Form Button */}
                        <button
                          type="button"
                          onClick={() => goToPatientForm(patient)}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-[#0B7775] transition hover:bg-teal-100"
                        >
                          <FiFileText size={17} />
                          Open Form
                          <FiChevronRight size={16} />
                        </button>

                        {/* Summary Button */}
                        <button
                          type="button"
                          onClick={() => goToPatientSummary(patient)}
                          className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-orange-50 px-3 py-2 text-sm font-semibold text-[#D9681E] transition hover:bg-[#D9681E] hover:text-white"
                        >
                          <FiClipboard size={17} />
                          Summary
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {!loading && patients.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-sm text-gray-400"
                    >
                      No patients found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-6 py-4 text-xs text-gray-400">
            Patient records are available according to the hospital's retention
            policy.
          </div>
        </div>
      </div>
    </div>
  );
}
