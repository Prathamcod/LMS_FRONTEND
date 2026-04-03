# LMS Software Intern

This project now uses custom authentication (no Clerk) with role-based access:

- student -> /student-dashboard
- instructor -> /instructor-dashboard
- admin -> /admin-dashboard (owner only)

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas
- Auth: JWT + role-based middleware

## 1) Setup Environment Variables

Copy `.env.example` to `.env` and update values.

```env
# Frontend
VITE_API_URL=http://localhost:5000/api

# Backend
PORT=5000
MONGO_URI=mongodb+srv://new-user31:Database1234@cluster0.tevfhhs.mongodb.net/lms_app?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=replace_with_strong_secret
ADMIN_EMAIL=your_admin_email@example.com
ADMIN_PASSWORD=your_admin_password
```

`ADMIN_EMAIL` and `ADMIN_PASSWORD` are used to create the admin account automatically if it does not exist.

## 2) Install and Run

```bash
npm install
npm run dev:full
```

This starts:

- frontend on Vite
- backend on `http://localhost:5000`

## 3) Authentication APIs

- `POST /api/auth/signup` (student/instructor only)
- `POST /api/auth/login`
- `GET /api/auth/me`

## 4) Role-Based APIs

- Instructor:
  - `GET /api/instructor/dashboard`
  - `GET /api/instructor/courses`
  - `POST /api/instructor/courses`
- Student:
  - `GET /api/student/dashboard`
  - `POST /api/student/code/execute` (student-only coding environment)
- Admin:
  - `GET /api/admin/dashboard` (admin-only)

## 5) Dashboard Features Included

### Instructor Dashboard

- Create and manage courses
- Add assignments counter per course
- View enrolled and earnings summary stats
- Modules shown:
  - My Courses
  - Add New Course
  - Students Enrolled
  - Assignments & Quiz
  - Course Analytics
  - Earnings Overview
  - Notifications
  - Profile Settings

### Student Dashboard

- Enrolled courses, progress and learning summary
- Assignment/quiz status cards
- Modules shown:
  - My Courses
  - Continue Learning
  - Assignments
  - Quiz/Test Results
  - Notifications
  - Progress Chart
  - Profile Settings
  - Online Coding Environment
- Student-only online coding runner (JavaScript)

### Admin Dashboard

- Owner-only stats for users, courses, and instructors

## Notes

- Signup does not allow admin role.
- Admin account is seeded from environment variables.
- Keep `.env` private and never commit production credentials.
