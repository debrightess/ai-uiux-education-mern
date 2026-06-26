# AI Education System for Teaching UI/UX Design

A full MERN stack web application for beginner-level UI/UX lessons, quizzes, design tasks, feedback, progress tracking, recommendations, and an AI learning assistant.

## Main Features

- Learner registration and login
- Admin login and dashboard
- Beginner UI/UX lessons
- Quizzes with automatic scoring and explanations
- Progress tracking and points
- AI learning assistant for UI/UX questions
- AI-based lesson recommendations from learner progress
- Design task submission and admin feedback
- Attractive responsive frontend built with React + Vite + Tailwind CSS
- REST API built with Node.js, Express, MongoDB, and JWT authentication

## Folder Structure

```text
ai-uiux-education-mern/
  backend/       Express + MongoDB API
  frontend/      React + Vite client
```

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

Update `backend/.env` if your MongoDB URL is different.

Default backend runs on:

```text
http://localhost:5000
```

## 2. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Default frontend runs on:

```text
http://localhost:5173
```

## Seeded Accounts

```text
Admin:
Email: admin@uiuxai.com
Password: Admin12345

Learner:
Email: learner@uiuxai.com
Password: Learner12345
```

## Notes

- The AI assistant works locally using a UI/UX rule-based knowledge engine, so it does not require a paid AI API key.
- You can later replace `backend/src/controllers/aiController.js` with an external LLM provider if needed.
- The admin dashboard contains management views for users, lessons, learner progress, and task submissions.
