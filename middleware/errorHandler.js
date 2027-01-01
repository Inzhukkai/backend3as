function errorHandler(error, req, res, next) {
  // PostgreSQL unique violation: duplicate email
  if (error.code === "23505") {
    return res.status(409).json({
      error: "A profile with this email already exists."
    });
  }

  const status = error.status || 500;

  if (status === 500) {
    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }

  return res.status(status).json({
    error: error.message
  });
}

module.exports = errorHandler;