const express = require("express");
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const mongoose = require("mongoose");
const morgan = require("morgan");
const app = express();

const taskRoute = require("./routes/taskRoute.js");

// middleware
app.use(express.json());
app.use(morgan("dev"));
// db connection
const db = process.env.DATA_BASE.replace(
  "<PASSWORD>",
  process.env.DATABASE_PASSWORD
);
mongoose
  .connect(db)
  .then(() => {
    console.log("db connection successful");
  })
  .catch((err) => console.log("DB connection error:", err));

// router
app.use("/api/v1/tasks", taskRoute);
// server start
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`app run on port ${port}`);
});
