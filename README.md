# StayNest

StayNest backend server — a TypeScript Express API with authentication (including Google OAuth), sessions and MongoDB.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB with Mongoose
- **Auth:** JWT, Passport (Google OAuth), express-session, bcrypt
- **Middleware:** Helmet, Morgan, CORS, compression, express-validator

## 📁 Project Structure

```text
Server/   # Express + TypeScript API
```

## 🚀 Getting Started

```bash
cd Server
npm install
npm run dev
```

> Copy `Server/.env.example` to `Server/.env` and fill it in. The server starts
> without MongoDB/Google credentials (landing page + `/api/health` work), but
> data routes need `MONGODB_URL`, auth needs `JWT_SECRET`/`JWT_REFRESH_SECRET`,
> and Google sign-in only registers when its credentials are set.

The root URL `/` serves a small API reference page (`Server/public/index.html`).
The mobile client is the separate `Stynestapp` repo.

## Deploy
Render via `render.yaml` (Docker, `Server/Dockerfile`, health check `/api/health`).
Env to supply: `MONGODB_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `SESSION_SECRET`,
`FRONTEND_URL`, and optionally `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`.

## 👤 Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
