import express from "express";
import { loginWardboy } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", loginWardboy);

export default router;