import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaArrowLeft, FaPrint } from "react-icons/fa6";
import { getPatientById } from "../services/dashboardService";
import "./PatientSummary.css";

const sections = [
  { key: "history", title: "01. History & Chief Complaints" },
  { key: "mental", title: "02. Mental Status Examination" },
  { key: "physical", title: "03. Physical Examination" },
  { key: "investigation", title: "04. Investigation" },
  { key: "diagnosis", title: "05. Diagnosis" },
  { key: "treatment", title: "06. Treatment / Advice Given" },
  { key: "progress", title: "07. Progress & Follow-up Notes" },
];

const complaintNames = {
  depression: "Depressive Disorder",
  mania: "Mood Disorder – Mania",
  schizophrenia: "Schizophrenia",
  anxiety: "Anxiety Disorder",
  addiction: "Addiction / Substance Use Disorder",
};

const getPatient = (response) =>
  response?.patient ||
  response?.data?.patient ||
  response?.data ||
  response ||
  null;

const joinParagraph = (items) =>
  Array.isArray(items) ? items.filter(Boolean).join(". ") : "";

const getDiagnosis = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean).join(". ");
  return (value || "").split("\n").filter(Boolean).join(". ");
};

const buildInitialContent = (patient) => {
  const complaints = (patient.chiefComplaints || [])
    .map((item) => complaintNames[item] || item)
    .filter(Boolean);

  return {
    history: joinParagraph(complaints),
    mental: joinParagraph(patient.mentalSymptoms),
    physical: joinParagraph(patient.physicalSymptoms),
    investigation: patient.investigation || "",
    diagnosis: getDiagnosis(patient.diagnosis),
    treatment: patient.treatment || "",
    progress: "",
  };
};

export default function PatientSummary() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const patientId = searchParams.get("patientId");

  const [patient, setPatient] = useState(null);
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadPatient = async () => {
      if (!patientId) {
        setError("Patient ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await getPatientById(patientId);
        const record = getPatient(response);

        if (!record?._id) {
          throw new Error("Patient record not found.");
        }

        if (!active) return;

        setPatient(record);
        setContent(buildInitialContent(record));
      } catch (err) {
        if (!active) return;

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load patient summary.",
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    loadPatient();

    return () => {
      active = false;
    };
  }, [patientId]);

  const updateContent = (key, value) => {
    setContent((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const visibleSections = useMemo(
    () =>
      sections.filter(
        (section) => (content[section.key] || "").trim().length > 0,
      ),
    [content],
  );

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <div className="summary-status">Loading patient summary...</div>;
  }

  if (error) {
    return (
      <div className="summary-status">
        <p>{error}</p>
        <button onClick={() => navigate("/staff/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="summary-page">
      {/* SCREEN TOOLBAR */}
      <div className="summary-toolbar no-print">
        <button
          className="summary-back"
          onClick={() => navigate("/staff/dashboard")}
        >
          <FaArrowLeft />
          Back to Dashboard
        </button>

        <div className="summary-actions">
          <button className="summary-print" onClick={handlePrint}>
            <FaPrint />
            Print Summary
          </button>
        </div>
      </div>

      {/* EDITABLE REPORT */}
      <main className="summary-paper">
        <header className="summary-hospital-header">
          <div className="summary-hospital-brand">
            <img src="/images/unde-logo.png" alt="UNDE Hospital" />

            <div>
              <h1>UNDE HOSPITAL</h1>
              <p>Mental Health Care</p>
            </div>
          </div>

          <div className="summary-hospital-contact">
            <strong>Dr. Sunil Unde</strong>
            <p>M.D. (Psychiatry)</p>
            <p>Opp. Ganpati Mandir, Subash Colony</p>
            <p>Shrirampur, Dist. Ahilyanagar</p>
            <p>Ph: (02422) 222414</p>
          </div>
        </header>

        <div className="summary-divider" />

        <div className="summary-sections">
          {visibleSections.map((section) => (
            <section className="summary-section" key={section.key}>
              <h2>{section.title}</h2>

              <textarea
                className="summary-editor"
                value={content[section.key] || ""}
                onChange={(event) =>
                  updateContent(section.key, event.target.value)
                }
                rows={Math.max(
                  2,
                  Math.ceil((content[section.key] || "").length / 105),
                )}
                aria-label={section.title}
              />
            </section>
          ))}
        </div>

        <div className="summary-signature">
          <div className="summary-signature-line" />
          <p>Doctor's Signature</p>
        </div>
      </main>

      <p className="summary-screen-note no-print">
        Changes are temporary and will not update the saved patient record.
      </p>
    </div>
  );
}
