import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FaPrint, FaFileCirclePlus } from "react-icons/fa6";

import {
  getPatientById,
  registerPatient,
  updatePatient,
} from "../services/dashboardService";

// ============================================================
// CLINICAL OPTIONS
// ============================================================

const clinicalOptions = [
  {
    id: "depression",
    name: "Depressive Disorder",
    marathi: "उदासीनता",
    mental: [
      "Persistent feelings of sadness, emptiness, or hopelessness (उदास वाटणे)",
      "Loss of interest or pleasure in daily activities (कशातही मन न रमणे)",
      "Lack of enthusiasm, low motivation, and feelings of worthlessness (निरुत्साही वाटणे)",
      "Difficulty concentrating, remembering, or making decisions",
      "Recurrent thoughts of death or suicide (आत्महत्येचे विचार येणे)",
    ],
    physical: [
      "Chronic fatigue, tiredness, and low physical energy",
      "Sleep disturbances (insomnia or sleeping too much)",
      "Significant changes in appetite and body weight (weight loss or gain)",
      "Psychomotor changes (noticeably slowed speech/movements or physical restlessness)",
      "Unexplained body aches, headaches, or digestive problems",
    ],
  },
  {
    id: "mania",
    name: "Mood Disorder – Mania",
    marathi: "हर्ष वायू",
    mental: [
      "Abnormally elevated, euphoric, or irritable mood (अतिउत्साहाचे झटके / अति उत्साही वाटणे)",
      "Racing thoughts and rapid, pressured speech (जास्त बोलणे)",
      "Inflated self-esteem or grandiosity (unrealistic beliefs about one's abilities or power)",
      "Easily distracted with poor judgment and impulsive decision-making",
      "Agitation, aggression, or violent behavior (हिंसक होणे)",
    ],
    physical: [
      "Markedly decreased need for sleep without feeling tired (झोपेची गरज कमी होणे)",
      "Extreme surge in physical energy and goal-directed hyperactivity",
      "Physical restlessness and inability to sit still",
      "Risk-taking physical behaviors (e.g., reckless driving, substance misuse)",
    ],
  },
  {
    id: "schizophrenia",
    name: "Schizophrenia",
    marathi: "स्किझोफ्रेनिया",
    mental: [
      "Delusions: Strong false beliefs, paranoia, or unwarranted suspicion (संशय वाटणे)",
      "Hallucinations: Seeing, hearing, or feeling things that are not real (भास होणे)",
      "Disorganized Thinking/Speech: Incoherent, illogical, or jumbled speech (असंबद्ध बोलणे)",
      "Negative Symptoms: Emotional flatness, social withdrawal, and lack of motivation",
      "Impulsive aggression or violent outbursts triggered by fear or delusions (हिंसक होणे)",
    ],
    physical: [
      "Aimless wandering or pacing without purpose (विनाकारण भटकंती करणे)",
      "Grossly disorganized behavior or inappropriate physical reactions",
      "Catatonia (unusual postures, rigid muscles, or lack of physical responsiveness)",
      "Neglect of personal hygiene, grooming, and nutrition",
    ],
  },
  {
    id: "anxiety",
    name: "Anxiety Disorder",
    marathi: "काळजीचे आजार",
    mental: [
      "Excessive, uncontrollable worry about everyday matters (जास्त काळजी वाटणे)",
      "Irrational fear or a constant sense of impending danger (अकारण भिती वाटणे)",
      "Feeling mentally on edge, irritable, or restless (अस्वस्थ होणे)",
      "Difficulty concentrating or mind going blank due to worry",
    ],
    physical: [
      "Heart palpitations, racing heart, or chest tightness (छातीत धडधड होणे)",
      "Trembling or shaking of hands and body (कंप होणे)",
      "Feeling of heaviness in the head, dizziness, or headaches (डोके जड वाटणे)",
      "Sweating, shortness of breath, muscle tension, and stomach upset",
    ],
  },
  {
    id: "addiction",
    name: "Addiction / Substance Use Disorder",
    marathi: "व्यसनाधिनता",
    mental: [
      "Intense cravings and preoccupation with obtaining and using substances like cigarettes, cannabis, opium, or alcohol (सिगारेट, गांजा, अफू, दारू व इतर अमली पदार्थांचे सेवन करणे)",
      "Inability to control or cut down substance use despite wanting to",
      "Mood swings, irritability, anxiety, or paranoia during intoxication or withdrawal",
      "Neglecting work, school, or family responsibilities due to substance use",
    ],
    physical: [
      "Tolerance: Needing progressively larger amounts of the substance to achieve the same effect",
      "Withdrawal Symptoms: Physical sickness when stopping use (shaking, sweating, nausea, rapid heart rate, or seizures)",
      "Deteriorating physical health (weight loss, bloodshot eyes, slurred speech, poor coordination, or organ damage)",
    ],
  },
];

// ============================================================
// INITIAL FORM
// ============================================================

const createInitialForm = () => ({
  registrationNo: "",
  serialNumber: "",
  date: new Date().toISOString().split("T")[0],
  patientName: "",
  age: "",
  gender: "",
  mobile: "",
  address: "",
  admissionDate: "",
  dischargeDate: "",
  chiefComplaints: [],
  mentalSymptoms: [],
  physicalSymptoms: [],
  investigation: "",
  diagnosis: "",
  treatment: "",
});

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().split("T")[0];
};

const extractPatient = (response) => {
  if (!response) return null;

  if (response.patient) return response.patient;
  if (response.data?.patient) return response.data.patient;
  if (response.data?._id) return response.data;
  if (response._id) return response;

  return null;
};

export default function PatientRegistration() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const patientId = searchParams.get("patientId");
  const isExistingPatient = Boolean(patientId);

  const [form, setForm] = useState(createInitialForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // LOAD EXISTING PATIENT
  useEffect(() => {
    if (!patientId) {
      setForm(createInitialForm());
      setError("");
      setSuccess("");
      return;
    }

    let isMounted = true;

    const loadPatient = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPatientById(patientId);
        const patient = extractPatient(response);

        if (!patient) {
          throw new Error("Patient record not found.");
        }

        if (!isMounted) return;

        setForm({
          registrationNo: patient.registrationNo ?? "",
          serialNumber: patient.serialNumber ?? "",
          date: formatDate(patient.date),
          patientName: patient.patientName ?? "",
          age: patient.age ?? "",
          gender: patient.gender ?? "",
          mobile: patient.mobile ?? "",
          address: patient.address ?? "",
          admissionDate: formatDate(patient.admissionDate),
          dischargeDate: formatDate(patient.dischargeDate),
          chiefComplaints: patient.chiefComplaints ?? [],
          mentalSymptoms: patient.mentalSymptoms ?? [],
          physicalSymptoms: patient.physicalSymptoms ?? [],
          investigation: patient.investigation ?? "",
          diagnosis: patient.diagnosis ?? "",
          treatment: patient.treatment ?? "",
        });
      } catch (err) {
        if (!isMounted) return;

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load patient record.",
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadPatient();

    return () => {
      isMounted = false;
    };
  }, [patientId]);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // TOGGLE SYMPTOMS
  const toggleItem = (key, item) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].includes(item)
        ? prev[key].filter((x) => x !== item)
        : [...prev[key], item],
    }));

    setError("");
    setSuccess("");
  };

  // TOGGLE CHIEF COMPLAINTS
  const toggleComplaint = (id) => {
    const selected = form.chiefComplaints.includes(id);
    const related = clinicalOptions.find((item) => item.id === id);

    setForm((prev) => ({
      ...prev,

      chiefComplaints: selected
        ? prev.chiefComplaints.filter((x) => x !== id)
        : [...prev.chiefComplaints, id],

      mentalSymptoms: selected
        ? prev.mentalSymptoms.filter((x) => !related.mental.includes(x))
        : prev.mentalSymptoms,

      physicalSymptoms: selected
        ? prev.physicalSymptoms.filter((x) => !related.physical.includes(x))
        : prev.physicalSymptoms,
    }));

    setError("");
    setSuccess("");
  };

  const selectedConditions = clinicalOptions.filter((item) =>
    form.chiefComplaints.includes(item.id),
  );

  const mentalOptions = selectedConditions.flatMap((item) => item.mental);
  const physicalOptions = selectedConditions.flatMap((item) => item.physical);

  // SAVE AND PRINT
  const handlePrintForm = async () => {
    if (!form.patientName.trim()) {
      setError("Please enter patient name.");
      return;
    }

    if (form.age === "" || Number(form.age) < 0) {
      setError("Please enter a valid patient age.");
      return;
    }

    if (!form.gender) {
      setError("Please select patient gender.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const patientData = {
        ...form,
        patientName: form.patientName.trim(),
        age: Number(form.age),
      };

      const response = isExistingPatient
        ? await updatePatient(patientId, patientData)
        : await registerPatient(patientData);

      const patient = extractPatient(response);

      if (!patient) {
        throw new Error("Invalid patient save response.");
      }

      const updatedForm = {
        ...form,
        registrationNo: patient.registrationNo ?? form.registrationNo,
        serialNumber: patient.serialNumber ?? form.serialNumber,
        date: formatDate(patient.date) || form.date,
      };

      setForm(updatedForm);

      setSuccess(
        isExistingPatient
          ? "Patient record updated successfully."
          : "Patient registered successfully.",
      );

      if (!isExistingPatient && patient._id) {
        navigate(`/patient-registration?patientId=${patient._id}`, {
          replace: true,
        });
      }

      // Print using updated backend values
      setTimeout(() => {
        window.print();
      }, 500);
    } catch (err) {
      console.error("Patient save error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to save patient record.",
      );
    } finally {
      setSaving(false);
    }
  };

  // NEW FORM
  const newForm = () => {
    if (
      window.confirm(
        "Start a new patient form? Unsaved information will be cleared.",
      )
    ) {
      setForm(createInitialForm());
      setError("");
      setSuccess("");
      navigate("/patient-registration");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // DIGITAL INPUT
  const inputField = (label, name, type = "text", placeholder = "") => (
    <label className="flex flex-col gap-2" key={name}>
      <span className="text-xs font-bold tracking-wide text-slate-600">
        {label}
      </span>

      <input
        type={type}
        name={name}
        value={form[name] ?? ""}
        onChange={handleChange}
        placeholder={placeholder}
        min={type === "number" ? "0" : undefined}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:bg-white focus:ring-4 focus:ring-teal-700/10"
      />
    </label>
  );

  const textAreaField = (label, name, placeholder) => (
    <label className="flex flex-col gap-2" key={name}>
      <span className="text-xs font-bold tracking-wide text-slate-600">
        {label}
      </span>

      <textarea
        name={name}
        value={form[name] ?? ""}
        onChange={handleChange}
        rows={3}
        placeholder={placeholder}
        className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:bg-white focus:ring-4 focus:ring-teal-700/10"
      />
    </label>
  );

  const symptomCard = (key, item) => {
    const selected = form[key].includes(item);

    return (
      <label
        key={item}
        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed transition ${
          selected
            ? "border-teal-700 bg-teal-50 text-teal-900"
            : "border-slate-200 bg-white text-slate-600 hover:border-teal-300"
        }`}
      >
        <input
          type="checkbox"
          checked={selected}
          onChange={() => toggleItem(key, item)}
          className="mt-1 accent-teal-800"
        />

        <span>{item}</span>
      </label>
    );
  };

  // ORIGINAL HOSPITAL FORM
  const compactField = (label, name, type = "text") => (
    <label className="patient-row" key={name}>
      <span className="patient-label">{label}:</span>

      <input
        type={type}
        name={name}
        value={form[name] ?? ""}
        onChange={handleChange}
        className="clinical-input"
      />
    </label>
  );

  const section = (title, content) => (
    <section className="clinical-section">
      <h2 className="clinical-heading">{title}</h2>
      {content}
    </section>
  );

  const symptomItem = (key, item) => {
    const selected = form[key].includes(item);

    return (
      <label
        key={item}
        className={`symptom-row ${
          selected ? "symptom-selected" : "symptom-unselected"
        }`}
      >
        <input
          type="checkbox"
          checked={selected}
          onChange={() => toggleItem(key, item)}
        />

        <span>{item}</span>
      </label>
    );
  };

  const printInlineField = (label, name) => (
    <div className="clinical-inline" key={name}>
      <strong>{label}:</strong>

      <input
        name={name}
        value={form[name] ?? ""}
        onChange={handleChange}
        className="clinical-inline-input"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      {/* DIGITAL ENTRY INTERFACE */}
      <div className="print:hidden">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-[#073C42] px-5 py-4 text-white shadow-lg">
          <button
            onClick={() => navigate("/staff/dashboard")}
            className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/10"
          >
            ← Dashboard
          </button>

          <div className="text-center">
            <h1 className="text-sm font-bold tracking-wider">UNDE HOSPITAL</h1>
            <p className="text-xs text-teal-100">Patient Management</p>
          </div>

          <span className="rounded-full bg-white/10 px-3 py-2 text-xs">
            {isExistingPatient ? "Existing Record" : "New Registration"}
          </span>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold tracking-[2px] text-[#D9681E]">
                PATIENT MANAGEMENT
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#073C42] md:text-4xl">
                Patient Registration
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Enter patient details and clinical observations.
              </p>
            </div>

            <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-[#073C42] text-3xl text-white shadow-lg md:flex">
              ✚
            </div>
          </div>

          {loading && (
            <div className="mb-5 rounded-xl bg-teal-50 p-4 text-sm text-teal-800">
              Loading patient record...
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* PATIENT DETAILS */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-800">
                01
              </div>

              <div>
                <h2 className="font-bold text-[#073C42]">
                  Patient Information
                </h2>
                <p className="text-xs text-slate-400">
                  Personal and contact details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {inputField("Patient Name", "patientName", "text", "Full name")}
              {inputField("Registration Date", "date", "date")}
              {inputField("Age", "age", "number", "Age in years")}

              <label className="flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-600">Gender</span>

                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-700"
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              {inputField("Mobile Number", "mobile", "tel", "Contact number")}
              {inputField("Address", "address", "text", "Patient address")}
              {inputField("Admission Date", "admissionDate", "date")}
              {inputField("Discharge Date", "dischargeDate", "date")}
            </div>
          </section>

          {/* CLINICAL CONDITIONS */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-800">
                02
              </div>

              <div>
                <h2 className="font-bold text-[#073C42]">Chief Complaints</h2>
                <p className="text-xs text-slate-400">
                  Select relevant clinical conditions
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {clinicalOptions.map((item) => {
                const selected = form.chiefComplaints.includes(item.id);

                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => toggleComplaint(item.id)}
                    className={`rounded-xl border p-5 text-left transition ${
                      selected
                        ? "border-teal-700 bg-teal-50"
                        : "border-slate-200 hover:border-teal-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-sm text-[#073C42]">
                        {item.name}
                      </strong>

                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md border text-xs ${
                          selected
                            ? "border-teal-800 bg-teal-800 text-white"
                            : "border-slate-300 text-slate-400"
                        }`}
                      >
                        {selected ? "✓" : "+"}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      {item.marathi}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* MENTAL SYMPTOMS */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-800">
                03
              </div>

              <div>
                <h2 className="font-bold text-[#073C42]">
                  Mental Status Examination
                </h2>
                <p className="text-xs text-slate-400">
                  Select relevant mental symptoms
                </p>
              </div>
            </div>

            {mentalOptions.length ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {mentalOptions.map((item) =>
                  symptomCard("mentalSymptoms", item),
                )}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-400">
                Select a clinical condition to display related symptoms.
              </p>
            )}
          </section>

          {/* PHYSICAL SYMPTOMS */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-800">
                04
              </div>

              <div>
                <h2 className="font-bold text-[#073C42]">
                  Physical Examination
                </h2>
                <p className="text-xs text-slate-400">
                  Select relevant physical symptoms
                </p>
              </div>
            </div>

            {physicalOptions.length ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {physicalOptions.map((item) =>
                  symptomCard("physicalSymptoms", item),
                )}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-slate-400">
                Select a clinical condition to display related symptoms.
              </p>
            )}
          </section>

          {/* NOTES */}
          <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-800">
                05
              </div>

              <div>
                <h2 className="font-bold text-[#073C42]">Clinical Notes</h2>
                <p className="text-xs text-slate-400">
                  Investigation, diagnosis and treatment
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {textAreaField(
                "Investigation",
                "investigation",
                "Enter investigation details...",
              )}

              {textAreaField("Diagnosis", "diagnosis", "Enter diagnosis...")}

              {textAreaField(
                "Treatment / Advice Given",
                "treatment",
                "Enter treatment and advice...",
              )}
            </div>
          </section>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#073C42] p-5 text-white md:flex-row md:items-center">
            <div>
              <strong className="text-sm">Ready to save patient record</strong>
              <p className="mt-1 text-xs text-teal-100">
                Save patient details and print the hospital form.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={newForm}
                disabled={saving || loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#073C42] transition hover:bg-teal-50 disabled:opacity-50"
              >
                <FaFileCirclePlus />
                New Patient
              </button>

              <button
                onClick={handlePrintForm}
                disabled={saving || loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#D9681E] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#BD5615] disabled:opacity-50"
              >
                <FaPrint />
                {saving
                  ? "Saving Patient..."
                  : isExistingPatient
                    ? "Update & Print"
                    : "Save & Print"}
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* PRINTABLE UNDE HOSPITAL FORM */}
      <div className="hospital-paper hidden print:block">
        {/* HOSPITAL HEADER */}
        <header className="hospital-header">
          <div className="header-left">
            <img
              src="/images/unde-logo.png"
              alt="UNDE Hospital Logo"
              className="hospital-logo"
            />

            <div>
              <strong>Dr. Sunil Unde</strong>
              <p>M.D. (Psychiatry)</p>

              <p>
                Reg. No.{" "}
                <strong>{form.registrationNo || "Not Assigned"}</strong>
              </p>

              <p>
                Patient Serial No.{" "}
                <strong>{form.serialNumber || "Not Assigned"}</strong>
              </p>
            </div>
          </div>

          <div className="header-right">
            <h1>UNDE HOSPITAL</h1>
            <p>Mental Health Care</p>
            <p>Opp. Ganpati Mandir, Subash Colony</p>
            <p>Shrirampur, Dist. Ahilyanagar</p>
            <p>Ph: (02422) 222414</p>
          </div>
        </header>

        <div className="form-title">PATIENT REGISTRATION FORM</div>

        {/* PATIENT DETAILS */}
        {section(
          "PATIENT DETAILS",
          <div className="patient-details">
            {compactField("Patient Name", "patientName")}
            {compactField("Registration Date", "date", "date")}
            {compactField("Age", "age", "number")}

            <label className="patient-row">
              <span className="patient-label">Gender:</span>

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="clinical-input"
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </label>

            {compactField("Mobile Number", "mobile")}
            {compactField("Address", "address")}
            {compactField("Date of Admission", "admissionDate", "date")}
            {compactField("Date of Discharge", "dischargeDate", "date")}
          </div>,
        )}

        {/* CHIEF COMPLAINTS */}
        {section(
          "CHIEF COMPLAINTS",
          <div className="compact-clinical-list">
            {clinicalOptions.map((item) => {
              const selected = form.chiefComplaints.includes(item.id);

              return (
                <label
                  key={item.id}
                  className={`complaint-row ${
                    selected ? "complaint-selected" : "complaint-unselected"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleComplaint(item.id)}
                  />

                  <strong>{item.name}</strong>

                  <span className="complaint-marathi">({item.marathi})</span>
                </label>
              );
            })}
          </div>,
        )}

        {/* MENTAL STATUS */}
        {section(
          "MENTAL STATUS EXAMINATION",
          <div className="compact-clinical-list">
            {mentalOptions.map((item) => symptomItem("mentalSymptoms", item))}
          </div>,
        )}

        {/* PHYSICAL EXAMINATION */}
        {section(
          "PHYSICAL EXAMINATION",
          <div className="compact-clinical-list">
            {physicalOptions.map((item) =>
              symptomItem("physicalSymptoms", item),
            )}
          </div>,
        )}

        {/* INVESTIGATION */}
        {section(
          "INVESTIGATION",
          printInlineField("Investigation", "investigation"),
        )}

        {/* DIAGNOSIS */}
        {section("DIAGNOSIS", printInlineField("Diagnosis", "diagnosis"))}

        {/* TREATMENT */}
        {section(
          "TREATMENT / ADVICE GIVEN",
          printInlineField("Treatment", "treatment"),
        )}

        {/* SIGNATURES */}
        <footer className="signature-footer">
          <div>
            Patient / Relative Signature
            <div className="signature-line" />
          </div>

          <div>
            Staff Signature
            <div className="signature-line" />
          </div>

          <div>
            Doctor Signature
            <div className="signature-line" />
            <strong>Dr. Sunil Unde</strong>
            <p>M.D. (Psychiatry)</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
