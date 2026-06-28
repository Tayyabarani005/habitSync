import express from "express";
import cors from "cors";
import habitRoutes from "./routes/habit.routes";
import logRoutes from "./routes/log.routes";
import authRoutes from "./routes/auth.routes";
import statsRoutes from "./routes/stats.routes";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "Habit Tracker API Running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/logs", logRoutes);
app.use("/api/stats", statsRoutes);

export default app;