const Student = require("../models/student");


exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json(student);
    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
};


exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student deleted" });
    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
};


exports.getTopper = async (req, res) => {
    try {
        const topper = await Student.findOne().sort({ marks: -1 });

        if (!topper) {
            return res.status(404).json({ message: "No students found" });
        }

        res.status(200).json(topper);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};