import { Router } from "express";
import mongoose from "mongoose";
import {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const router = Router();

// Reject malformed ids before they reach the database.
router.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400);
    return next(new Error("Invalid student id."));
  }
  next();
});

router.route("/").get(getStudents).post(createStudent);
router.route("/:id").get(getStudent).put(updateStudent).delete(deleteStudent);

export default router;
