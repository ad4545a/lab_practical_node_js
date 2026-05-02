const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    marks: {
        type: Number,
        required: [true, "Marks are required"],
        min: [0, "Marks must be >= 0"]
    },
    course: {
        type: String,
        required: [true, "Course is required"]
    }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);