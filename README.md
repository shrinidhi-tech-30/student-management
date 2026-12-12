# Student Register (MERN)

React (Vite) frontend + Express / Mongoose / MongoDB backend.

## Run

You need MongoDB running locally, or a MongoDB Atlas connection string.

**Terminal 1 – backend**
```bash
cd backend
npm install
copy .env.example .env        # macOS/Linux: cp .env.example .env
npm run dev
```

**Terminal 2 – frontend**
```bash
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server forwards `/api/*` to http://localhost:5000.

Optional sample data (deletes existing students first): `cd backend && npm run seed`

## API

| Method | Endpoint             | Purpose            |
| ------ | -------------------- | ------------------ |
| GET    | /api/health          | Server check       |
| GET    | /api/students        | List all students  |
| GET    | /api/students/:id    | One student        |
| POST   | /api/students        | Create             |
| PUT    | /api/students/:id    | Update             |
| DELETE | /api/students/:id    | Delete             |

Student body: `{ "name": "...", "email": "...", "course": "..." }`

Errors return `{ "message": "...", "errors": { "email": "..." } }`
(400 validation, 409 duplicate email, 404 not found).

## Structure

```
student-management/
├── backend/
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── middleware/{asyncHandler,errorHandler}.js
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── app.js
│   ├── server.js
│   ├── seed.js
│   ├── .env.example
│   └── package.json
├── src/
│   ├── api/studentApi.js
│   ├── components/{StudentForm,StudentList}.jsx
│   ├── data/courses.js
│   ├── App.jsx  main.jsx  App.css  index.css
├── vite.config.js
└── package.json
```

## Deploying

Set `VITE_API_URL` (e.g. `https://your-api.com/api`) when building the frontend,
and set `CLIENT_URL` in the backend `.env` to your frontend's address.
