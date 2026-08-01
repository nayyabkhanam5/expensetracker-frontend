# ExpenseTracker — Frontend

**Assignment 2 — TechnerLab Bootcamp · MERN Stack + AI Engineering**

React (Vite) + Tailwind CSS frontend for the ExpenseTracker app.

## Author
Nayyab Khanam

## Backend API

This frontend connects to the live backend: https://expensetracker-backend-production-c378.up.railway.app

Backend source code: https://github.com/nayyabkhanam5/expensetracker-backend

## Tech Stack
- React (Vite)
- Tailwind CSS v3

## Project Structure

expensetracker-frontend/
├── src/
│ ├── App.jsx
│ ├── api/
│ │ └── expenseApi.js
│ └── components/
│ ├── ExpenseForm.jsx
│ ├── ExpenseList.jsx
│ ├── ExpenseItem.jsx
│ ├── FilterBar.jsx
│ └── StatsPanel.jsx

---

## How to Run

```bash
npm install
npm run dev
```

Runs on `http://localhost:5173`. Make sure the backend server is running separately at `http://localhost:3000`.

## Features
- Dedicated API layer (`src/api/expenseApi.js`) — no fetch calls inside components
- Add, filter, and delete expenses with confirmation dialog
- Category-coloured badges, formatted currency and dates
- Live stats panel (total expenses, total amount, by category)
- **Bonus:** Inline edit — click a title or amount to edit it directly
- **Bonus:** Dark mode toggle using Tailwind `dark:` classes

---
