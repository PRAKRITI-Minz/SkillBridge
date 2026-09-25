const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const app = express();

/* Connect Database */
connectDB();

/* Middleware */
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

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/opportunities", require("./routes/opportunityRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/recommendations", require("./routes/recommendationRoutes"));

/* Test Route */
app.get("/", (req, res) => {
  res.json({
    message: "SkillBridge API is running 🚀",
  });
});
/* Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillBridge server running on port ${PORT}`);
});
