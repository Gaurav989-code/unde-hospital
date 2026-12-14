import mongoose from "mongoose";

const wardboySchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    name: {
      type: String,
      required: true,
      default: "Wardboy",
    },
  },
  {
    timestamps: true,
  },
);

const Wardboy = mongoose.model("Wardboy", wardboySchema);

export default Wardboy;
