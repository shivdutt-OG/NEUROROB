# NeuroRob

Full-stack web application for **NeuroRob** — robotics DIY kits, custom engineering services (Traceworks, Layerworks, ProtoLab), workshops, customer dashboard, and admin management.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Zustand, Axios, Framer Motion, Three.js (`@react-three/fiber`, `@react-three/drei`)
- **Backend:** Node.js, Express, Supabase (`@supabase/supabase-js`), Razorpay

## Project Structure

```text
neurorob2-main/
├── backend/              # Express API server (Supabase + Razorpay)
│   ├── scripts/          # Database SQL migrations and maintenance scripts
│   ├── src/              # Middleware, config, routes, utils
│   ├── .env.example      # Backend environment template
│   └── server.js         # Express entry point
├── public/               # Static assets
├── src/                  # React frontend source
│   ├── components/
│   ├── config/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── store/
│   └── utils/
├── .env.example          # Frontend environment template
└── dev-server.js         # Combined frontend + backend dev launcher
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
npm --prefix backend install
```

### 2. Configure Environment Variables

Copy the example templates and fill in your credentials:

- **Frontend:** copy `.env.example` to `.env.local`
  - `VITE_API_URL` (e.g. `http://localhost:5000/api`)
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `VITE_RAZORPAY_KEY_ID`
- **Backend:** copy `backend/.env.example` to `backend/.env`
  - `PORT` (default `5000`)
  - `NODE_ENV` (`development` or `production`)
  - `FRONTEND_URL` (e.g. `http://localhost:5173`)
  - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_KEY`
  - `RAZORPAY_KEY_ID`, `RAZORPAY_SECRET`

### 3. Run Locally

```bash
# Start both backend and frontend dev servers
npm run dev

# Or start frontend only
npm run dev:frontend
```

## Available Scripts

- `npm run dev` — Run backend and frontend concurrently via `dev-server.js`
- `npm run dev:frontend` — Run Vite dev server only
- `npm run build` — Build frontend for production (`dist/`)
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint
- `npm run format:check` / `npm run format` — Check or format `src/` with Prettier
