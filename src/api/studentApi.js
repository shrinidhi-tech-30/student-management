// Set VITE_API_URL (e.g. https://my-api.com/api) when deploying.
// In development the Vite proxy handles plain "/api".
const BASE = import.meta.env.VITE_API_URL || "/api";

export class ApiError extends Error {
  constructor(message, status, fields) {
    super(message);
    this.status = status;
    this.fields = fields; // { email: "...", name: "..." } when the server sends them
  }
}

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new ApiError("Cannot reach the server. Is the backend running?", 0);
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data.message || "Something went wrong.", res.status, data.errors);
  }
  return data;
}

export const getStudents = () => request("/students");

export const createStudent = (student) =>
  request("/students", { method: "POST", body: JSON.stringify(student) });

export const updateStudent = (id, student) =>
  request(`/students/${id}`, { method: "PUT", body: JSON.stringify(student) });

export const deleteStudent = (id) => request(`/students/${id}`, { method: "DELETE" });
