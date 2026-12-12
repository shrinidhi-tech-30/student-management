import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Enter the student's full name."],
      trim: true,
      maxlength: [80, "Name must be 80 characters or fewer."],
    },
    email: {
      type: String,
      required: [true, "Enter an email address."],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email, like name@campus.edu."],
    },
    course: {
      type: String,
      required: [true, "Choose a course."],
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
