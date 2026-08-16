export const notFound = (req, res, next) => {
  res.status(404).json({ message: `Endpoint tidak ditemukan: ${req.originalUrl}` });
};

export const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(", ") });
  }

  if (err.code === 11000) {
    return res.status(409).json({ message: "Email sudah terdaftar." });
  }

  const status = err.statusCode || 500;
  res.status(status).json({ message: err.message || "Terjadi kesalahan pada server." });
};
