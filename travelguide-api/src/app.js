import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes.js";
import destinationRoutes from "./routes/destinationRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Izinkan request dari localhost/127.0.0.1 port berapa pun (Vite suka pindah
// port otomatis kalau port sebelumnya masih dipakai proses lain), plus
// CLIENT_URL kalau diisi manual di .env untuk kebutuhan production.
const localhostPattern = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
const vercelPattern = /^https:\/\/[a-zA-Z0-9-]+\.vercel\.app$/;
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || localhostPattern.test(origin) || vercelPattern.test(origin) || origin === process.env.CLIENT_URL) {
        return callback(null, true);
      }
      callback(new Error("Origin tidak diizinkan oleh CORS."));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "TravelGuide API berjalan." });
});

app.use("/api/auth", authRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/articles", articleRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
