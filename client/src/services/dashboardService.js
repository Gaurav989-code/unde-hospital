import api from "./api";

// ============================================================
// DASHBOARD STATISTICS
// ============================================================

export const getDashboardStats = async () => {
  const response = await api.get("/patients/stats");
  return response.data;
};

// ============================================================
// RECENT PATIENTS
// ============================================================

export const getRecentPatients = async () => {
  const response = await api.get("/patients/recent");
  return response.data;
};

// ============================================================
// SEARCH PATIENTS BY NAME
// ============================================================

export const searchPatients = async (name) => {
  const response = await api.get("/patients", {
    params: {
      search: name,
    },
  });

  return response.data;
};

// ============================================================
// GET SINGLE PATIENT
// ============================================================

export const getPatientById = async (id) => {
  const response = await api.get(`/patients/${id}`);
  return response.data;
};

// ============================================================
// REGISTER NEW PATIENT
// ============================================================

export const registerPatient = async (patientData) => {
  const response = await api.post("/patients/register", patientData);
  return response.data;
};

// ============================================================
// UPDATE EXISTING PATIENT
// ============================================================

export const updatePatient = async (id, patientData) => {
  const response = await api.put(`/patients/${id}`, patientData);
  return response.data;
};
