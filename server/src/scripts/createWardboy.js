import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Wardboy from "../models/Wardboy.js";

dotenv.config();

const createWardboy = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const username = process.env.WARDBOY_USERNAME;
    const password = process.env.WARDBOY_PASSWORD;

    const hashedPassword = await bcrypt.hash(password, 12);

    await Wardboy.findOneAndUpdate(
      {},
      {
        username,
        password: hashedPassword,
        name: "Wardboy",
      },
      {
        upsert: true,
        new: true,
      },
    );

    console.log("Wardboy login created successfully");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createWardboy();
