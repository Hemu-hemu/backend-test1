const express = require("express");

const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Hemanth" },
    { id: 2, name: "Rahul" }
];

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API");
});

// GET All Students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// GET Student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    res.status(200).json(student);
});

// POST Student
app.post("/students", (req, res) => {
    const newStudent = {
        id: req.body.id,
        name: req.body.name
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student Added Successfully",
        student: newStudent
    });
});

// PUT Student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    student.name = req.body.name;

    res.status(200).json({
        message: "Student Updated Successfully",
        student: student
    });
});

// DELETE Student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    students = students.filter(student => student.id !== id);

    res.status(200).json({
        message: "Student Deleted Successfully",
        students: students
    });
});

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});