import { useState } from "react";
import { FaPrint, FaFileCirclePlus } from "react-icons/fa6";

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

// Read current number without changing localStorage.
// This prevents React StrictMode from incrementing twice.
const getCurrentRegistrationNumber = () => {
  return Number(localStorage.getItem("undeLastRegNo")) || 79176;
};

const createInitialForm = (
  registrationNo = getCurrentRegistrationNumber() + 1,
) => ({
  registrationNo,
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

export default function PatientRegistration() {
  const [form, setForm] = useState(createInitialForm);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const toggleItem = (key, item) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].includes(item)
        ? prev[key].filter((x) => x !== item)
        : [...prev[key], item],
    }));
  };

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
  };

  const selectedConditions = clinicalOptions.filter((item) =>
    form.chiefComplaints.includes(item.id),
  );

  const mentalOptions = selectedConditions.flatMap((item) => item.mental);
  const physicalOptions = selectedConditions.flatMap((item) => item.physical);

  // Advance registration number only when starting a new form.
  const newForm = () => {
    if (
      window.confirm(
        "Start a new patient form? Current unsaved information will be cleared.",
      )
    ) {
      const nextNumber = form.registrationNo + 1;

      localStorage.setItem("undeLastRegNo", nextNumber.toString());

      setForm(createInitialForm(nextNumber));

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const inputClass =
    "clinical-input w-full border-0 border-b border-gray-400 bg-transparent py-1 text-sm outline-none focus:border-[#D9681E]";

  const compactField = (label, name, type = "text") => (
    <label className="patient-row">
      <span className="patient-label">{label}:</span>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        className={inputClass}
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
          className="accent-[#D9681E] print:hidden"
        />

        <span className="print:hidden">{selected ? "☑ " : "☐ "}</span>
        <span>{item}</span>
      </label>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 print:bg-white print:p-0">
      <div className="hospital-paper mx-auto bg-white text-black">
        {/* Hospital Letterhead */}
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
                Reg. No. <strong>{form.registrationNo}</strong>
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

        {/* Patient Details */}
        {section(
          "PATIENT DETAILS",
          <div className="patient-details">
            {compactField("Patient Name", "patientName")}
            {compactField("Registration Date", "date", "date")}
            {compactField("Age", "age")}
            <label className="patient-row">
              <span className="patient-label">Gender:</span>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className={inputClass}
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

        {/* Chief Complaints */}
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
                    className="accent-[#D9681E] print:hidden"
                  />

                  <span className="print:hidden">{selected ? "☑ " : "☐ "}</span>

                  <strong>{item.name}</strong>
                  <span className="complaint-marathi">({item.marathi})</span>
                </label>
              );
            })}
          </div>,
        )}

        {/* Mental Status Examination */}
        {section(
          "MENTAL STATUS EXAMINATION",
          selectedConditions.length === 0 ? (
            <p className="text-xs text-gray-500 print:hidden">
              Select chief complaints to show related mental status options.
            </p>
          ) : (
            <div className="compact-clinical-list">
              {mentalOptions.map((item) => symptomItem("mentalSymptoms", item))}
            </div>
          ),
        )}

        {/* Physical Examination */}
        {section(
          "PHYSICAL EXAMINATION",
          selectedConditions.length === 0 ? (
            <p className="text-xs text-gray-500 print:hidden">
              Select chief complaints to show related physical status options.
            </p>
          ) : (
            <div className="compact-clinical-list">
              {physicalOptions.map((item) =>
                symptomItem("physicalSymptoms", item),
              )}
            </div>
          ),
        )}

        {/* Investigation */}
        {section(
          "INVESTIGATION",
          <textarea
            name="investigation"
            value={form.investigation}
            onChange={handleChange}
            rows={2}
            className="clinical-textarea"
          />,
        )}

        {/* Diagnosis */}
        {section(
          "DIAGNOSIS",
          <textarea
            name="diagnosis"
            value={form.diagnosis}
            onChange={handleChange}
            rows={2}
            className="clinical-textarea"
          />,
        )}

        {/* Treatment */}
        {section(
          "TREATMENT / ADVICE GIVEN",
          <textarea
            name="treatment"
            value={form.treatment}
            onChange={handleChange}
            rows={2}
            className="clinical-textarea"
          />,
        )}

        {/* Signatures */}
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

        {/* Action Buttons */}
        <div className="mt-4 flex justify-end gap-3 print:hidden">
          <button
            onClick={newForm}
            className="flex items-center gap-2 rounded-xl border bg-white px-5 py-3 font-semibold text-[#073C42]"
          >
            <FaFileCirclePlus />
            New Form
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl bg-[#D9681E] px-6 py-3 font-semibold text-white"
          >
            <FaPrint />
            Print Form
          </button>
        </div>
      </div>
    </div>
  );
}
