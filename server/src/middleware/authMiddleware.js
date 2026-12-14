import jwt from "jsonwebtoken";
import Wardboy from "../models/Wardboy.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please login first.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const wardboy = await Wardboy.findById(decoded.id);

    if (!wardboy) {
      return res.status(401).json({
        success: false,
        message: "Wardboy account not found.",
      });
    }

    req.wardboy = wardboy;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token. Please login again.",
    });
  }
};

export default authMiddleware;
