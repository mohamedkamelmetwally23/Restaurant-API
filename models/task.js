const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  address: {
    building: String,
    coord: [Number],
    street: String,
    zipcode: String,
  },
  borough: String,
  cuisine: String,
  grades: [
    {
      date: { type: Date }, // ✅ النوع الصحيح
      grade: String,
      score: Number,
    },
  ],
  name: {
    type: String,
    required: [true, "Restaurant must have a name"],
  },
  restaurant_id: String,
});

const Task = mongoose.model("Task", taskSchema);
module.exports = Task;
