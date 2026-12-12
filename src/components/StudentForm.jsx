import { useEffect, useState } from "react";
import { COURSES } from "../data/courses";

const EMPTY = { name: "", email: "", course: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function StudentForm({ editing, students, onSubmit, onCancel }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setValues(editing ? { name: editing.name, email: editing.email, course: editing.course } : EMPTY);
    setErrors({});
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Enter the student's full name.";
    if (!values.email.trim()) {
      next.email = "Enter an email address.";
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = "Enter a valid email, like name@campus.edu.";
    } else if (
      students.some(
        (s) =>
          s.email.toLowerCase() === values.email.trim().toLowerCase() &&
          s._id !== editing?._id
      )
    ) {
      next.email = "A student with this email already exists.";
    }
    if (!values.course) next.course = "Choose a course.";
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim(),
        course: values.course,
      });
      if (!editing) setValues(EMPTY);
    } catch (err) {
      // Field errors from the API, or one general message (e.g. server offline).
      setErrors(err.fields ? { ...err.fields } : { form: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2 className="form__title">{editing ? "Edit student" : "Add a student"}</h2>

      <div className="field">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          autoComplete="off"
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="field__error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          autoComplete="off"
          aria-invalid={!!errors.email}
        />
        {errors.email && <p className="field__error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="course">Course</label>
        <select
          id="course"
          name="course"
          value={values.course}
          onChange={handleChange}
          aria-invalid={!!errors.course}
        >
          <option value="">Select a course</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.course && <p className="field__error">{errors.course}</p>}
      </div>

      {errors.form && (
        <p className="field__error" role="alert">
          {errors.form}
        </p>
      )}

      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? "Saving…" : editing ? "Save changes" : "Add student"}
        </button>
        {editing && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
