import rateLimit from "express-rate-limit";
import { config } from "../core/config.js";

export const mcpRateLimiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: config.RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too Many Requests",
    message: "Rate limit exceeded (60 requests per minute). Please retry later.",
  },
});
