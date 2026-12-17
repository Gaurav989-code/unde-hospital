import mongoose from "mongoose";
import Patient from "../models/Patient.js";
import Counter from "../models/Counter.js";

// ============================================================
// REGISTER NEW PATIENT
// ============================================================

export const registerPatient = async (req, res) => {
  try {
    const {
      date,
      patientName,
      age,
      gender,
      mobile,
      address,
      admissionDate,
      dischargeDate,
      chiefComplaints,
      mentalSymptoms,
      physicalSymptoms,
      investigation,
      diagnosis,
      treatment,
    } = req.body;

    if (!patientName?.trim() || age === "" || age == null || !gender) {
      return res.status(400).json({
        success: false,
        message: "Patient name, age and gender are required.",
      });
    }

    if (!Number.isFinite(Number(age)) || Number(age) < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid patient age.",
      });
    }

    // Increment patient serial number
    const counter = await Counter.findByIdAndUpdate(
      "patientSerial",
      { $inc: { sequence: 1 } },
      { new: true, upsert: true },
    );

    const patient = await Patient.create({
      serialNumber: counter.sequence,

      // Fixed registration number for every patient
      registrationNo: 79176,

      date: date || new Date(),
      patientName: patientName.trim(),
      age: Number(age),
      gender,
      mobile: mobile || "",
      address: address || "",
      admissionDate: admissionDate || null,
      dischargeDate: dischargeDate || null,
      chiefComplaints: chiefComplaints || [],
      mentalSymptoms: mentalSymptoms || [],
      physicalSymptoms: physicalSymptoms || [],
      investigation: investigation || "",
      diagnosis: diagnosis || "",
      treatment: treatment || "",
    });

    return res.status(201).json({
      success: true,
      message: "Patient registered successfully.",
      patient,
    });
  } catch (error) {
    console.error("Register Patient Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to register patient.",
      error: error.message,
    });
  }
};

// ============================================================
// GET ALL PATIENTS - LAST 10 DAYS ONLY
// SEARCH BY PATIENT NAME ONLY
// ============================================================

export const getAllPatients = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

    const skip = (page - 1) * limit;
    const search = req.query.search?.trim();

    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

    const filter = {
      createdAt: { $gte: tenDaysAgo },
    };

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.patientName = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    const [patients, totalPatients] = await Promise.all([
      Patient.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),

      Patient.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      totalPatients,
      currentPage: page,
      totalPages: Math.ceil(totalPatients / limit),
      patients,
    });
  } catch (error) {
    console.error("Get Patients Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch patients.",
      error: error.message,
    });
  }
};

// ============================================================
// GET RECENT PATIENTS - LAST 20 DAYS
// ============================================================

export const getRecentPatients = async (req, res) => {
  try {
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 20);

    const patients = await Patient.find({
      createdAt: { $gte: tenDaysAgo },
    })
      .sort({ createdAt: -1 })
      .limit(20);

    return res.status(200).json({
      success: true,
      patients,
    });
  } catch (error) {
    console.error("Get Recent Patients Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch recent patients.",
      error: error.message,
    });
  }
};

// ============================================================
// GET SINGLE PATIENT BY ID
// ============================================================

export const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID.",
      });
    }

    const patient = await Patient.findOne({
      _id: id,
      createdAt: {
        $gte: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient record not found or no longer available.",
      });
    }

    return res.status(200).json({
      success: true,
      patient,
    });
  } catch (error) {
    console.error("Get Patient Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch patient record.",
      error: error.message,
    });
  }
};

// ============================================================
// UPDATE PATIENT
// ============================================================

export const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID.",
      });
    }

    const {
      date,
      patientName,
      age,
      gender,
      mobile,
      address,
      admissionDate,
      dischargeDate,
      chiefComplaints,
      mentalSymptoms,
      physicalSymptoms,
      investigation,
      diagnosis,
      treatment,
    } = req.body;

    if (!patientName?.trim() || age === "" || age == null || !gender) {
      return res.status(400).json({
        success: false,
        message: "Patient name, age and gender are required.",
      });
    }

    if (!Number.isFinite(Number(age)) || Number(age) < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid patient age.",
      });
    }

    const patient = await Patient.findOneAndUpdate(
      {
        _id: id,
        createdAt: {
          $gte: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        },
      },
      {
        $set: {
          date: date || new Date(),
          patientName: patientName.trim(),
          age: Number(age),
          gender,
          mobile: mobile || "",
          address: address || "",
          admissionDate: admissionDate || null,
          dischargeDate: dischargeDate || null,
          chiefComplaints: chiefComplaints || [],
          mentalSymptoms: mentalSymptoms || [],
          physicalSymptoms: physicalSymptoms || [],
          investigation: investigation || "",
          diagnosis: diagnosis || "",
          treatment: treatment || "",
        },
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient record not found or no longer available.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Patient record updated successfully.",
      patient,
    });
  } catch (error) {
    console.error("Update Patient Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update patient record.",
      error: error.message,
    });
  }
};

// ============================================================
// DASHBOARD STATISTICS
// NO CONDITION-WISE STATISTICS
// ============================================================
export const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();

    // Get today's date in Indian Standard Time
    const istDate = new Date(
      now.toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
      }),
    );

    const year = istDate.getFullYear();
    const month = istDate.getMonth();
    const day = istDate.getDate();

    // Convert IST midnight to UTC
    const todayStart = new Date(Date.UTC(year, month, day) - 330 * 60 * 1000);

    const tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);

    const monthStart = new Date(Date.UTC(year, month, 1) - 330 * 60 * 1000);

    const threeMonthsStart = new Date(
      Date.UTC(year, month - 2, 1) - 330 * 60 * 1000,
    );

    // Total registrations
    const totalPatients = await Patient.countDocuments();

    // Today's registrations (IST)
    const todayPatients = await Patient.countDocuments({
      createdAt: {
        $gte: todayStart,
        $lt: tomorrowStart,
      },
    });

    // This month
    const monthPatients = await Patient.countDocuments({
      createdAt: {
        $gte: monthStart,
        $lte: now,
      },
    });

    // Last 3 months including current month
    const threeMonthsPatients = await Patient.countDocuments({
      createdAt: {
        $gte: threeMonthsStart,
        $lte: now,
      },
    });

    // Last 10 days including today
    const trendStart = new Date(todayStart.getTime() - 9 * 24 * 60 * 60 * 1000);

    const trendPatients = await Patient.find({
      createdAt: {
        $gte: trendStart,
        $lt: tomorrowStart,
      },
    }).select("createdAt");

    // Initialize all 10 days with zero
    const registrationTrend = [];

    for (let i = 0; i < 10; i++) {
      const currentDay = new Date(
        trendStart.getTime() + i * 24 * 60 * 60 * 1000,
      );

      const dateString = currentDay.toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      });

      registrationTrend.push({
        date: dateString,
        count: 0,
      });
    }

    // Count registrations for each IST date
    trendPatients.forEach((patient) => {
      const patientDate = new Date(patient.createdAt).toLocaleDateString(
        "en-CA",
        {
          timeZone: "Asia/Kolkata",
        },
      );

      const dayData = registrationTrend.find(
        (item) => item.date === patientDate,
      );

      if (dayData) {
        dayData.count += 1;
      }
    });

    return res.status(200).json({
      success: true,
      stats: {
        totalPatients,
        todayPatients,
        monthPatients,
        threeMonthsPatients,
      },
      registrationTrend,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
};
