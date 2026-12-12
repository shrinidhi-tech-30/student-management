// Optional: fills the database with sample students.
// WARNING: this deletes every existing student first.   Run: npm run seed
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Student from "./models/Student.js";

const samples = [
  { name: "Aarav Menon", email: "aarav.menon@campus.edu", course: "Computer Science" },
  { name: "Priya Raghavan", email: "priya.r@campus.edu", course: "Data Science" },
  { name: "Karthik Subramanian", email: "karthik.s@campus.edu", course: "Electronics" },
];

await connectDB();
await Student.deleteMany({});
await Student.insertMany(samples);
console.log(`Seeded ${samples.length} students.`);
await mongoose.disconnect();
