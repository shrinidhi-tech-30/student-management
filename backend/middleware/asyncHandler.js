// Sends any error thrown inside an async route to the error handler.
export default (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
