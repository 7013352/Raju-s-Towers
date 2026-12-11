# Raju's Towers — Interactive 3D Real Estate Explorer

An interactive 3D architectural real-estate web application featuring a 12-story residential tower, interactive floor picker, floor-plate unit explorer, architectural floor plans, 360° room tour, and live SMTP viewing-request emails.

## Tech Stack
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei
- **Backend:** Bun, Elysia, Nodemailer (SMTP)

## Local Setup

### 1. Backend (`backend/`)
```bash
cd backend
bun install
bun run index.ts
```

### 2. Frontend (`frontend/`)
```bash
cd frontend
bun install
bunx next dev --webpack
```
Open `http://localhost:3000` in your browser.

## Environment Variables

### Backend (`backend/.env`)
```env
PORT=4000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-google-app-password
RECEIVER_EMAIL=your-email@gmail.com
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Asset Credits
- 360° interior panoramas sourced from Poly Haven (CC0 Public Domain).

- ## Live Demo
- **Live Website (Frontend):** https://raju-s-towers.vercel.app
- **Live API (Backend):** https://rajustowers.onrender.com

## Deployment
- **Backend (`backend/`):** Deployed as a Web Service on **Render** using Bun (`bun install` / `bun run index.ts`) with SMTP environment variables configured in Render's dashboard.
- **Frontend (`frontend/`):** Deployed on **Vercel** with Root Directory set to `frontend` and `NEXT_PUBLIC_API_URL` pointing to `https://rajustowers.onrender.com`.
