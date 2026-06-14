# Bodylytics — BMI Calculator App

> **Understand Your Body, Improve Your Health**

A full-stack BMI Calculator with a React frontend and Node.js/Express backend.

---

## Quick Start (Frontend only — recommended to start)

```bash
# 1. Open this folder in VS Code
# 2. Open the terminal (Ctrl + ` or View → Terminal)

cd bodylytics          # root of this project
npm install            # installs React dependencies
npm start              # opens http://localhost:3000
```

That's it! The app runs fully in the browser — no backend needed to use the calculator.

---

## Frontend Features

- BMI Calculator with kg/lbs and cm/ft toggle
- Live validation on all inputs
- SVG gauge meter with animated needle
- Colour-coded BMI range chart
- Personalised health recommendations
- Full calculation history (saved in browser)
- BMI trend line chart
- CSV export of history
- Dark mode (toggle in navbar)
- Fully responsive — mobile, tablet, desktop

---

## Running the Backend (Optional — for user accounts & cloud sync)

The backend adds JWT authentication and MongoDB cloud storage.

### Prerequisites
- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account

### Setup

```bash
cd server
npm install

# Create your .env file:
cp .env.example .env
# Then edit .env and fill in MONGO_URI and JWT_SECRET
```

### Edit `.env`

```
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster.mongodb.net/bodylytics
JWT_SECRET=pick_any_long_random_string_here_32chars_min
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

### Start the backend

```bash
npm run dev    # development with auto-reload
# or
npm start      # production
```

Server runs at **http://localhost:5000**

---

## Project Structure

```
bodylytics/
├── src/                        ← React frontend
│   ├── App.js                  ← Root component & router
│   ├── styles.css              ← Global styles & animations
│   ├── components/
│   │   ├── Icon.js             ← SVG icon set
│   │   ├── Navbar.js           ← Sticky responsive navbar
│   │   ├── Footer.js           ← Footer with links
│   │   ├── BMIGauge.js         ← SVG gauge meter
│   │   └── BMIChart.js         ← BMI range bar chart
│   ├── pages/
│   │   ├── HomePage.js         ← Landing page
│   │   ├── CalculatorPage.js   ← BMI calculator + results
│   │   ├── HistoryPage.js      ← History table + trend chart
│   │   └── AboutPage.js        ← About BMI information
│   ├── context/
│   │   ├── AppContext.js       ← Global state (page, history, dark mode)
│   │   └── ToastContext.js     ← Toast notification system
│   ├── hooks/
│   │   └── useLocalStorage.js  ← Persistent local storage hook
│   └── utils/
│       └── bmi.js              ← BMI calculation logic & constants
│
├── server/                     ← Node.js/Express backend (optional)
│   ├── app.js                  ← Main server entry point
│   ├── models/
│   │   ├── User.js             ← User model with bcrypt
│   │   └── BMIRecord.js        ← BMI record model
│   ├── controllers/
│   │   ├── authController.js   ← Register, login, profile
│   │   └── bmiController.js    ← CRUD + stats + export
│   ├── routes/
│   │   ├── auth.js             ← /api/auth/*
│   │   └── bmi.js              ← /api/bmi/*
│   ├── middleware/
│   │   ├── auth.js             ← JWT protection middleware
│   │   ├── validate.js         ← express-validator handler
│   │   └── errorHandler.js     ← Global error handler
│   └── utils/
│       └── bmiService.js       ← Server-side BMI calculation
│
├── public/
│   └── index.html              ← HTML template
└── package.json                ← Frontend dependencies
```

---

## API Endpoints (Backend)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login, get JWT |
| GET | /api/auth/me | Get profile (auth required) |
| PUT | /api/auth/profile | Update profile (auth required) |
| POST | /api/bmi/calculate | Calculate & save BMI (auth required) |
| GET | /api/bmi/history | Get all records (auth required) |
| GET | /api/bmi/stats | Stats dashboard (auth required) |
| GET | /api/bmi/export | Download CSV (auth required) |
| GET | /api/bmi/:id | Single record (auth required) |
| DELETE | /api/bmi/:id | Delete record (auth required) |
| DELETE | /api/bmi/history | Clear all history (auth required) |

---

## Tech Stack

**Frontend:** React 18 · Context API · LocalStorage · SVG animations

**Backend:** Node.js · Express · MongoDB · Mongoose · JWT · bcrypt · Helmet · CORS

---

## Troubleshooting

**npm install fails** — Make sure Node.js 18+ is installed: `node --version`

**Port 3000 already in use** — The terminal will ask if you want to use a different port. Press `Y`.

**MongoDB connection error** — Check your MONGO_URI in `.env`. Make sure your IP is whitelisted in Atlas Network Access.
