import { useCallback, useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import { COURSES } from "./data/courses";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./api/studentApi";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("");

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setStudents(await getStudents());
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  // Errors are thrown on purpose: StudentForm catches them and shows them.
  const handleSubmit = async (data) => {
    setActionError("");
    if (editing) {
      const updated = await updateStudent(editing._id, data);
      setStudents((prev) => prev.map((s) => (s._id === updated._id ? updated : s)));
      setEditing(null);
    } else {
      const created = await createStudent(data);
      setStudents((prev) => [created, ...prev]);
    }
  };

  const handleDelete = async (id) => {
    setActionError("");
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((s) => s._id !== id));
      if (editing?._id === id) setEditing(null);
    } catch (err) {
      setActionError(err.message);
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const matchesQuery =
        !q || s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
      const matchesCourse = !courseFilter || s.course === courseFilter;
      return matchesQuery && matchesCourse;
    });
  }, [students, query, courseFilter]);

  const courseCount = new Set(students.map((s) => s.course)).size;
  const ready = !loading && !loadError;

  return (
    <div className="app">
      <header className="masthead">
        <h1 className="masthead__title">Student Register</h1>
        {ready && (
          <p className="masthead__count">
            <strong>{students.length}</strong>{" "}
            {students.length === 1 ? "student" : "students"} across{" "}
            <strong>{courseCount}</strong> {courseCount === 1 ? "course" : "courses"}
          </p>
        )}
      </header>

      <main className="layout">
        <aside className="panel panel--form">
          <StudentForm
            editing={editing}
            students={students}
            onSubmit={handleSubmit}
            onCancel={() => setEditing(null)}
          />
        </aside>

        <section className="panel panel--list" aria-label="Student list">
          <div className="toolbar">
            <input
              type="search"
              className="toolbar__search"
              placeholder="Search by name or email"
              aria-label="Search students"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="toolbar__filter"
              aria-label="Filter by course"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            >
              <option value="">All courses</option>
              {COURSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {actionError && (
            <p className="field__error" role="alert" style={{ padding: "0 14px 12px" }}>
              {actionError}
            </p>
          )}

          {loading && (
            <div className="empty">
              <p className="empty__title">Loading students…</p>
            </div>
          )}

          {loadError && (
            <div className="empty">
              <p className="empty__title">Couldn’t load students.</p>
              <p className="empty__hint">{loadError}</p>
              <button
                className="btn btn--ghost btn--sm"
                style={{ marginTop: 16 }}
                onClick={loadStudents}
              >
                Try again
              </button>
            </div>
          )}

          {ready && (
            <StudentList
              students={visible}
              hasAny={students.length > 0}
              onEdit={setEditing}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
    </div>
  );
}
