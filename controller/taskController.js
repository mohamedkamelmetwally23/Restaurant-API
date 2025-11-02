const Task = require("../models/task");
const ApiFeaturs = require("./../utils/ApiFeaturs");
const catchAsync = require("./../utils/catchAsync");
const AppError = require("./../utils/AppError");

// 🔹 Middleware: aliasTopTasks
exports.aliasTopTasks = (req, res, next) => {
  console.log("✅ Alias middleware ran");

  // نخزن إعدادات alias في متغير منفصل
  req.filteredQuery = {
    limit: "5",
    sort: "-grades.score,name",
    fields: "name,grades,borough",
  };

  next();
};

// 🔹 Controller: getTasks
exports.getTasks = catchAsync(async (req, res, next) => {
  const baseQuery = req.filteredQuery || req.query;
  const featuers = new ApiFeaturs(Task.find(), baseQuery)
    .filter()
    .sort()
    .fields()
    .pagination();
  const tasks = await featuers.query;
  console.log("✅ Number of tasks returned:", tasks.length);

  // 8️⃣ إرسال النتيجة
  res.status(200).json({
    status: "success",
    result: tasks.length,
    data: { tasks },
  });
});

exports.getTask = catchAsync(async (req, res, next) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    return next(new AppError("resturant not found ", 404));
  }
  res.status(202).json({
    status: "sucssed",
    data: task,
  });
});
exports.createTask = catchAsync(async (req, res, next) => {
  const newTask = await Task.create(req.body);
  res.status(201).json({
    status: "sucssed",
    data: newTask,
  });
});
exports.updateTask = catchAsync(async (req, res, next) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(204).json({
    status: "sucssed",
    data: task,
  });
});
exports.deleteTask = catchAsync(async (req, res, next) => {
  await Task.findByIdAndDelete(req.params.id);
  res.status(204).json({
    status: "sucssed",
    data: null,
  });
});

exports.getCountGrade = catchAsync(async (req, res, next) => {
  const task = await Task.aggregate([
    {
      $unwind: "$grades",
    },
    {
      $group: {
        _id: "$grades.grade",
        countGrade: { $sum: 1 },
        avgScore: { $avg: "$grades.score" },
        maxScore: { $max: "$grades.score" },
        cuisine: { $addToSet: "$cuisine" },
        name: { $addToSet: "$name" },
      },
    },
    { $sort: { _id: 1 } },
    {
      $addFields: {
        Grade: "$_id",
      },
    },
  ]);

  res.status(200).json({
    status: "success",
    results: task.length,
    data: task,
  });
});
exports.getCuisineStats = catchAsync(async (req, res, next) => {
  const stats = await Task.aggregate([
    {
      $unwind: "$grades", // نفكك المصفوفة grades
    },
    {
      $group: {
        _id: "$cuisine", // التجميع حسب نوع الأكل
        totalRestaurants: { $sum: 1 },
        maxScore: { $max: "$grades.score" },
        grades: { $addToSet: "$grades.grade" }, // أنواع التقييمات المختلفة في كل مطبخ
        restaurants: { $addToSet: "$name" }, // أسماء المطاعم الخاصة بكل مطبخ
      },
    },
    {
      $addFields: {
        cuisine: "$_id",
      },
    },
    {
      $project: {
        _id: 0,
        cuisine: 1,
        totalRestaurants: 1,
        avgScore: 1,
        maxScore: 1,
        grades: 1,
        restaurants: 1,
      },
    },
    {
      $sort: { maxScore: -1 },
    },
  ]);

  res.status(200).json({
    status: "success",
    results: stats.length,
    data: stats,
  });
});
exports.getTopCuisineStats = catchAsync(async (req, res, next) => {
  const stats = await Task.aggregate([
    {
      $unwind: "$grades", // نفكك المصفوفة grades
    },
    {
      $group: {
        _id: "$cuisine", // التجميع حسب نوع الأكل
        totalRestaurants: { $sum: 1 },
        maxScore: { $max: "$grades.score" },
        grades: { $addToSet: "$grades.grade" }, // أنواع التقييمات المختلفة في كل مطبخ
        restaurants: { $addToSet: "$name" }, // أسماء المطاعم الخاصة بكل مطبخ
      },
    },
    {
      $addFields: {
        cuisine: "$_id",
      },
    },
    {
      $project: {
        _id: 0,
        cuisine: 1,
        totalRestaurants: 1,
        avgScore: 1,
        maxScore: 1,
        grades: 1,
        restaurants: 1,
      },
    },
    {
      $sort: { maxScore: -1 },
    },
    { $limit: 5 },
  ]);

  res.status(200).json({
    status: "success",
    results: stats.length,
    data: stats,
  });
});
