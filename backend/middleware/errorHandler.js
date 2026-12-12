export function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
}

// Every error leaves the API as: { message, errors? }
// `errors` maps a field name to its message so the form can show it.
export function errorHandler(err, req, res, next) {
  if (err.name === "ValidationError") {
    const errors = {};
    for (const [field, detail] of Object.entries(err.errors)) {
      errors[field] = detail.message;
    }
    return res.status(400).json({ message: "Please fix the highlighted fields.", errors });
  }

  if (err.code === 11000) {
    const message = "A student with this email already exists.";
    return res.status(409).json({ message, errors: { email: message } });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON." });
  }

  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  if (status === 500) console.error(err);
  res.status(status).json({
    message: status === 500 ? "Server error. Please try again." : err.message,
  });
}
