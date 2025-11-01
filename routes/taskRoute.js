const express = require("express");

const router = express.Router();
const Task = require("./../models/task");
const taskController = require("./../controller/taskController");
router.route("/getCountGrade").get(taskController.getCountGrade);
router.route("/getCuisineStats").get(taskController.getCuisineStats);
router.route("/Top-5-Cuisine").get(taskController.getTopCuisineStats);

router
  .route("/TopTask")
  .get(taskController.aliasTopTasks, taskController.getTasks);
router.route("/").get(taskController.getTasks).post(taskController.createTask);
router
  .route("/:id")
  .get(taskController.getTask)
  .put(taskController.updateTask)
  .delete(taskController.deleteTask);

module.exports = router;
