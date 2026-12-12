import Student from "../models/Student.js";
import asyncHandler from "../middleware/asyncHandler.js";

// Only these fields may be written from a request body.
const pick = ({ name, email, course } = {}) => ({ name, email, course });

// GET /api/students
export const getStudents = asyncHandler(async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

// GET /api/students/:id
export const getStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    res.status(404);
    throw new Error("Student not found.");
  }
  res.json(student);
});

// POST /api/students
export const createStudent = asyncHandler(async (req, res) => {
  const student = await Student.create(pick(req.body));
  res.status(201).json(student);
});

// PUT /api/students/:id
export const updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    res.status(404);
    throw new Error("Student not found.");
  }
  student.set(pick(req.body));
  await student.save(); // runs validation, trimming and lowercase on email
  res.json(student);
});

// DELETE /api/students/:id
export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    res.status(404);
    throw new Error("Student not found.");
  }
  res.status(204).end();
});
