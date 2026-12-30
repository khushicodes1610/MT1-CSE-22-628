# API Reference

Base URL: `http://localhost:3000`

## 1. Create Student
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Khushi Gill","course":"CSE","age":20}'
```

- `201 Created` — Student added successfully
- `400 Bad Request` — Missing `name`, `course`, or `age`
- `409 Conflict` — Duplicate student name (case-insensitive)

## 2. List Students (with Optional Filter)
```bash
curl http://localhost:3000/api/students
curl "http://localhost:3000/api/students?course=CSE"
```

## 3. Get Student by ID
```bash
curl http://localhost:3000/api/students/1
```

## 4. Update Student
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Khushi Gill","course":"CSE-AI","age":20}'
```

## 5. Delete Student
```bash
curl -X DELETE http://localhost:3000/api/students/1
```
