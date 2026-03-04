# 🔥 HabitTracker

A beautiful, fully responsive daily habit tracking app built with **React**. Track your habits, build streaks, visualise progress, and stay motivated with daily quotes — all stored locally in your browser.

![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom%20Properties-1572b6?logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

<!-- Replace with your own screenshot after deploying -->
![HabitTracker Preview](screenshots/preview-dark.png)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| ✅ **Daily Tracking** | Toggle habits as complete each day with a satisfying animated checkbox |
| 🔥 **Streak Counter** | See current streaks for every habit — don't break the chain! |
| 📊 **Dashboard Stats** | At-a-glance metrics: total habits, today's progress, best streak, success rate |
| 📈 **Weekly Progress Chart** | Pure CSS bar chart showing your last 7 days of completion |
| 📅 **Monthly Calendar** | Heat-map style calendar for the current month |
| ✨ **Add / Edit / Delete** | Full CRUD with emoji picker, colour picker, and category selection |
| 🔀 **Drag & Drop Reorder** | Drag habits by the grip handle to arrange them in your preferred order |
| 🌙 **Dark & Light Theme** | Toggle between themes — preference saved in localStorage |
| 💾 **Local Storage** | All data persists in your browser — no account required |
| 🎉 **Confetti Celebration** | Complete all daily habits and get showered with confetti! |
| 💬 **Motivational Quotes** | Rotating quotes to keep you inspired |
| 📱 **Fully Responsive** | Works beautifully on desktop, tablet, and mobile |

---

## 🖼️ Screenshots

<!-- See "Adding Screenshots" section below for how to add these -->
| Dark Mode | Light Mode |
|-----------|------------|
| ![Dark Mode](screenshots/dark-mode.png) | ![Light Mode](screenshots/light-mode.png) |

| Add Habit Modal | Drag & Drop Reorder |
|-----------------|---------------------|
| ![Add Habit](screenshots/add-habit.png) | ![Drag Reorder](screenshots/drag-reorder.png) |

---

## 🛠️ Tech Stack

- **React 18** — Component-based UI with hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`)
- **CSS3** — Custom Properties (theming), Flexbox, Grid, animations, transitions
- **HTML5 Drag & Drop API** — Native browser drag-and-drop for habit reordering
- **Local Storage** — Persistent data with a custom `useLocalStorage` hook
- **Vite** — Lightning-fast dev server and build tool

> **No external UI libraries.** All styling is hand-crafted CSS to demonstrate core CSS skills.

---

## 📁 Project Structure

```
habit-tracker/
├── public/
│   └── favicon.svg
├── screenshots/            ← Add your screenshots here
├── src/
│   ├── components/
│   │   ├── AddHabit.jsx / .css      # Add / edit habit modal
│   │   ├── Calendar.jsx / .css       # Monthly heat-map calendar
│   │   ├── Confetti.jsx / .css       # Celebration animation
│   │   ├── Dashboard.jsx / .css      # Stats overview cards
│   │   ├── EmptyState.jsx / .css     # No-habits placeholder
│   │   ├── HabitCard.jsx / .css      # Individual habit row + drag handle
│   │   ├── HabitList.jsx / .css      # Habit list + drag-and-drop logic
│   │   ├── Header.jsx / .css         # App header + theme toggle
│   │   ├── ProgressChart.jsx / .css  # Weekly bar chart
│   │   └── Quote.jsx / .css          # Motivational quote rotator
│   ├── context/
│   │   └── ThemeContext.jsx          # Dark/light theme provider
│   ├── hooks/
│   │   └── useLocalStorage.js        # localStorage persistence hook
│   ├── utils/
│   │   ├── constants.js              # Categories, colours, quotes, defaults
│   │   └── helpers.js                # Date, streak, and stat calculations
│   ├── App.jsx / App.css
│   ├── index.css                     # Global styles & theme variables
│   └── main.jsx                      # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/opiumoiddev/Habit-Tracker.git
cd Habit-Tracker

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will open at **http://localhost:3001**.

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## 🧠 What I Learned

- **React Hooks** — Managing complex state with `useState`, side effects with `useEffect`, and optimising with `useMemo` / `useCallback`
- **Context API** — Global theme management without prop drilling
- **Custom Hooks** — Building reusable `useLocalStorage` for persistence
- **HTML5 Drag & Drop** — Native drag-and-drop API with visual drop indicators and persistent order
- **React Portals** — Rendering dropdown menus outside the DOM hierarchy to prevent clipping
- **CSS Custom Properties** — Implementing a complete dark/light theme system
- **CSS Animations** — Keyframe animations for checkmarks, confetti, floating icons
- **Date Manipulation** — Streak calculations, calendar grids, weekly progress using vanilla JavaScript Date
- **Responsive Design** — Mobile-first approach with CSS Grid and media queries

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/opiumoiddev">opiumoiddev</a>
</p>
