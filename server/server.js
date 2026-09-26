const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);

/* =========================
   AUTHENTICATION
========================= */

app.use("/api/auth", require("./routes/authRoutes"));

/* =========================
   USERS / PROFILE
========================= */

app.use("/api/users", require("./routes/userRoutes"));

/* =========================
   OPPORTUNITIES
========================= */

app.use("/api/opportunities", require("./routes/opportunityRoutes"));

/* =========================
   APPLICATIONS
========================= */

app.use("/api/applications", require("./routes/applicationRoutes"));

/* =========================
   DASHBOARDS
========================= */

app.use("/api/dashboard", require("./routes/dashboardRoutes"));

/* =========================
   RECOMMENDATIONS
========================= */

app.use("/api/recommendations", require("./routes/recommendationRoutes"));

/* =========================
   ASSESSMENTS
========================= */

app.use("/api/assessments", require("./routes/assessmentRoutes"));

/* =========================
   LEARNING PROGRAMS
========================= */

app.use("/api/learning-programs", require("./routes/learningProgramRoutes"));

/* =========================
   PUBLIC PORTFOLIOS
========================= */

app.use("/api/public-portfolios", require("./routes/publicPortfolioRoutes"));

/* =========================
   INTERNSHIPS
========================= */

app.use("/api/internships", require("./routes/internshipRoutes"));

/* =========================
   ANALYTICS
========================= */

app.use("/api/analytics", require("./routes/analyticsRoutes"));

app.use("/api/ai", require("./routes/aiRoutes"));
/* =========================
   ROOT
========================= */

app.get("/", (req, res) => {
  res.json({
    message: "SkillBridge API is running 🚀",
  });
});

/* =========================
   PORT
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillBridge server running on port ${PORT}`);
});
