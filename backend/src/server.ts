import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env";
import enquiryRoutes from "./routes/enquiry.routes";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "100kb" }));

const publicLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_PUBLIC,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests from this IP. Please try again later.",
  },
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    provider: env.DB_PROVIDER,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/enquiries", publicLimiter, enquiryRoutes);

app.listen(env.PORT, () => {
  console.log(`Lotus Packers & Movers API running on http://localhost:${env.PORT} [provider=${env.DB_PROVIDER}]`);
});