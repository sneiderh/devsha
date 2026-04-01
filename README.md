# Devsha — Portfolio Website

A modern, animated portfolio website with a dark neon aesthetic. Built with React + Vite on the frontend and Express.js on the backend.

---

## Project Structure

```
devsha/
├── frontend/     # React 19 + Vite + Tailwind CSS v4 + GSAP
├── backend/      # Node.js + Express.js + Nodemailer
└── REQUIREMENTS.md
```

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

---

## Backend

### Setup

```bash
cd backend
npm install
```

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

`.env` variables:

| Variable       | Description                              | Default                   |
|----------------|------------------------------------------|---------------------------|
| `PORT`         | Port the backend listens on              | `3001`                    |
| `FRONTEND_URL` | Allowed CORS origin (your frontend URL)  | `http://localhost:5173`   |
| `EMAIL_HOST`   | SMTP host for sending contact emails     | `smtp.gmail.com`          |
| `EMAIL_PORT`   | SMTP port                                | `587`                     |
| `EMAIL_USER`   | SMTP username / email address            | —                         |
| `EMAIL_PASS`   | SMTP password or app password            | —                         |
| `EMAIL_TO`     | Recipient address for contact form emails| —                         |

### Run (development)

```bash
npm run dev
```

Uses `nodemon` — the server restarts automatically on file changes.

### Run (production)

```bash
npm start
```

The backend will be available at `http://localhost:3001`.

### Available Endpoints

| Method | Path           | Description                        |
|--------|----------------|------------------------------------|
| GET    | `/api/health`  | Health check — returns `{ status: "ok" }` |
| POST   | `/api/contact` | Submit contact form (requires `name`, `email`, `message`) |

---

## Frontend

### Setup

```bash
cd frontend
npm install
```

### Run (development)

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

The frontend expects the backend running at `http://localhost:3001`. If you change the backend port, update `FRONTEND_URL` in the backend `.env` accordingly.

### Build (production)

```bash
npm run build
```

Output goes to `frontend/dist/`. Serve that directory with any static file host or `vite preview`:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Running Both Together

Open two terminal windows:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, Vite, Tailwind CSS v4, GSAP 3 |
| Backend  | Node.js 18+, Express.js 5, Nodemailer |
| Routing  | React Router v7                     |
| Hosting  | fly.io (backend + frontend)         |

---

## Contact

- Email: sneider.hernandez@outlook.com
- GitHub: https://github.com/sneiderh/
- UpWork: https://upwork.com/freelancers/sneiderhernandez
- LinkedIn: https://www.linkedin.com/in/sneider-hernandez-arenas/
