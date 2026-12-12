import { useState } from "react";
import { COURSES } from "../data/courses";

const initials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

export default function StudentList({ students, hasAny, onEdit, onDelete }) {
  const [confirmingId, setConfirmingId] = useState(null);

  if (students.length === 0) {
    return (
      <div className="empty">
        <p className="empty__title">
          {hasAny ? "No students match your search." : "No students yet."}
        </p>
        <p className="empty__hint">
          {hasAny
            ? "Try a different name, email, or clear the course filter."
            : "Use the form to add your first student."}
        </p>
      </div>
    );
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Student</th>
          <th>Email</th>
          <th>Course</th>
          <th className="table__actions-head">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => {
          const tone = Math.max(0, COURSES.indexOf(s.course)) % 6;
          return (
            <tr key={s._id}>
              <td data-label="Student">
                <div className="person">
                  <span className={`avatar avatar--${tone}`} aria-hidden="true">
                    {initials(s.name)}
                  </span>
                  <span className="person__name">{s.name}</span>
                </div>
              </td>
              <td data-label="Email" className="table__email">
                {s.email}
              </td>
              <td data-label="Course">
                <span className={`tag tag--${tone}`}>{s.course}</span>
              </td>
              <td className="table__actions">
                {confirmingId === s._id ? (
                  <>
                    <button
                      className="btn btn--danger btn--sm"
                      onClick={() => {
                        onDelete(s._id);
                        setConfirmingId(null);
                      }}
                    >
                      Delete {s.name.split(" ")[0]}
                    </button>
                    <button
                      className="btn btn--ghost btn--sm"
                      onClick={() => setConfirmingId(null)}
                    >
                      Keep
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn btn--ghost btn--sm" onClick={() => onEdit(s)}>
                      Edit
                    </button>
                    <button
                      className="btn btn--ghost btn--sm"
                      onClick={() => setConfirmingId(s._id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
