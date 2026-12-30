# Students REST API (`MT1-CSE-22-628`)

Express 5 CRUD REST API for managing student records in memory.

## Endpoints

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/students` | Add a new student (`name`, `course`, `age`) |
| `GET` | `/api/students` | List all students (optional `?course=` filter) |
| `GET` | `/api/students/:id` | Fetch a single student by ID |
| `PUT` | `/api/students/:id` | Update a student record by ID |
| `DELETE` | `/api/students/:id` | Delete a student record by ID |

## Running Locally

```bash
npm start
```

The server listens on `http://localhost:3000`.

## API Testing

See [`docs/API_REFERENCE.md`](docs/API_REFERENCE.md) for `curl` examples and [`requests.http`](requests.http) for VS Code REST Client requests.

## License

MIT License © 2026 Khushi Gill
