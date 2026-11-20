const express = require('express');

const app = express();

app.use(express.json());

// Store students in memory
let students = [];
let nextId = 1;

// 1. POST - Add a new student
app.post('/api/students', (req, res) => {
    const { name, course, age } = req.body;

    if (!name || !course || age === undefined) {
        return res.status(400).json({
            message: "Missing student data"
        });
    }

    const duplicate = students.find(
        student => student.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
        return res.status(409).json({
            message: "Student name already exists"
        });
    }

    const newStudent = {
        id: nextId++,
        name,
        course,
        age
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});


// 2. GET - Get all students
app.get('/api/students', (req, res) => {
    const { course } = req.query;

    if (course) {
        const filteredStudents = students.filter(
            student => student.course.toLowerCase() === course.toLowerCase()
        );

        return res.status(200).json(filteredStudents);
    }

    res.status(200).json(students);
});


// 3. GET - Get student by ID
app.get('/api/students/:id', (req, res) => {
    const student = students.find(
        student => student.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});


// 4. PUT - Update student
app.put('/api/students/:id', (req, res) => {
    const student = students.find(
        student => student.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, course, age } = req.body;

    if (!name || !course || age === undefined) {
        return res.status(400).json({
            message: "Missing student data"
        });
    }

    const duplicate = students.find(
        s => s.name.toLowerCase() === name.toLowerCase() && s.id !== student.id
    );

    if (duplicate) {
        return res.status(409).json({
            message: "Student name already exists"
        });
    }

    student.name = name;
    student.course = course;
    student.age = age;

    res.status(200).json({
        message: "Student updated successfully",
        student
    });
});


// 5. DELETE - Delete student
app.delete('/api/students/:id', (req, res) => {
    const index = students.findIndex(
        student => student.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});


// Start server on port 3000
app.listen(3000, () => {
    console.log("Students API running on port 3000");
});