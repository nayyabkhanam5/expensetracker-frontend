# ExpenseTracker — Frontend

**Assignment 2 — TechnerLab Bootcamp · MERN Stack + AI Engineering**

React (Vite) + Tailwind CSS frontend for ExpenseTracker featuring a modern **Fintech Purple Gradient UI** design.

## Author
Nayyab Khanam

## Backend API

This frontend connects to the backend REST API:
- Local Backend: `http://localhost:3000`
- Deployed Backend: `https://expensetracker-backend-production-c378.up.railway.app`
- Backend Source Code: [expensetracker-backend](https://github.com/nayyabkhanam5/expensetracker-backend)

## Tech Stack
- **React (Vite)**
- **Tailwind CSS v3** (Custom glassmorphism, HSL color tokens, dark mode)
- **Pure React SVG Donut & Progress Charts**

---

## Project Structure

```
expensetracker-frontend/
├── src/
│   ├── App.jsx            # Main app container, Hero Purple Gradient Header & navigation
│   ├── api/
│   │   └── expenseApi.js  # Dedicated API layer (fetch wrappers for REST endpoints)
│   └── components/
│       ├── ExpenseForm.jsx # Slide-down / modal form with category pill selectors
│       ├── ExpenseList.jsx # Transaction list with empty state card handling
│       ├── ExpenseItem.jsx # Transaction card with category avatar icons & inline editing
│       ├── FilterBar.jsx   # Search & multi-filter bar with instant reset
│       └── StatsPanel.jsx  # Donut chart & visual category percentage breakdown
```

---

## How to Run

```bash
npm install
npm run dev
```

Runs on `http://localhost:5173`. Make sure the backend server is running separately at `http://localhost:3000`.

---

## Features
- 🎨 **Modern Fintech Purple Aesthetic:** Styled with purple-indigo gradient hero card, category avatars, glassmorphism containers, and smooth micro-interactions.
- 📊 **Visual Analytics & Donut Chart:** Interactive SVG donut chart and category percentage progress bars.
- ⚡ **Modal & Quick Add Form:** Slide-down form with category pill buttons (`🍕 Food`, `🚗 Transport`, `🛍️ Shopping`, etc.).
- ✏️ **Inline Editing:** Click any expense title or amount directly inside its card to edit it inline.
- 🔍 **Filter & Search Bar:** Filter transactions by search text, category, minimum amount, and maximum amount.
- 📥 **CSV Export:** One-click CSV download directly from the top navigation bar.
- 🌙 **Dark / Light Mode Toggle:** Smooth theme switcher using Tailwind `dark:` classes.
- 📱 **Mobile First & Responsive:** Optimized layout for both desktop dashboards and mobile screens.

---
