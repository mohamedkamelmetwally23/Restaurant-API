const express = require("express");
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const morgan = require("morgan");
const AppError = require("./utils/AppError.js");
const GlobalErrorHandiling = require("./controller/erorrController.js");
const app = express();

const taskRoute = require("./routes/taskRoute.js");

// middleware
app.use(express.json());
console.log(process.env.NODE_ENV);
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}
// router
app.use("/api/v1/tasks", taskRoute);
// catch-all route
app.use((req, res, next) => {
  next(new AppError(`can't find ${req.originalUrl} on this server`, 404));
});

// error-handling middleware
app.use(GlobalErrorHandiling);

module.exports = app;
