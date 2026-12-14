import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    serialNumber: {
      type: Number,
      unique: true,
      required: true,
    },

    registrationNo: {
      type: Number,
      default: 79176,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    patientName: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 0,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },

    mobile: {
      type: String,
      default: "",
      trim: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
    },

    admissionDate: {
      type: Date,
      default: null,
    },

    dischargeDate: {
      type: Date,
      default: null,
    },

    chiefComplaints: {
      type: [String],
      default: [],
    },

    mentalSymptoms: {
      type: [String],
      default: [],
    },

    physicalSymptoms: {
      type: [String],
      default: [],
    },

    investigation: {
      type: String,
      default: "",
    },

    diagnosis: {
      type: String,
      default: "",
    },

    treatment: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);
// Automatically delete patient records 30 days after creation
patientSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 30 * 24 * 60 * 60 },
);
const Patient = mongoose.model("Patient", patientSchema);

export default Patient;
