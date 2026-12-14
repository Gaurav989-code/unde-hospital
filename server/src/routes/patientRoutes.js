import express from "express";

import {
  registerPatient,
  getAllPatients,
  getRecentPatients,
  getPatientById,
  updatePatient,
  getDashboardStats,
} from "../controllers/patientController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All patient endpoints require wardboy authentication
router.use(authMiddleware);

// Dashboard statistics
router.get("/stats", getDashboardStats);

// Recent patients
router.get("/recent", getRecentPatients);

// Search / list patients
router.get("/", getAllPatients);

// Register new patient
router.post("/register", registerPatient);

// Get one patient by MongoDB ID
router.get("/:id", getPatientById);

// Update existing patient
router.put("/:id", updatePatient);

export default router;
