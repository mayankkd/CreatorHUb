# CreatorHub – Security, Deployment & Containerization Guide (CA3)

This guide covers all 5 CA3 enhancements implemented in **CreatorHub**:
1. **JWT Authentication, Refresh Tokens, and Rate Limiting**
2. **Password Hashing using bcrypt (`bcryptjs`)**
3. **Backend Deployment on Render**
4. **Frontend Deployment on Vercel**
5. **Docker Containerization (`Dockerfile` + `docker-compose.yml`)**

---

## 1. JWT Authentication, Refresh Tokens & Rate Limiting

### Dual-Token JWT Flow
- **Access Token (`15m`)**: Signed with `JWT_SECRET`, sent in `Authorization: Bearer <token>` header.
- **Refresh Token (`7d`)**: Signed with `JWT_REFRESH_SECRET`. Its SHA-256 hash is persisted in MongoDB (`User.refreshTokens`) to enable **token rotation** and **logout revocation**.
- **Endpoints**:
  - `POST /api/auth/register` — Registers user and returns `{ accessToken, refreshToken, user }`.
  - `POST /api/auth/login` — Authenticates credentials and returns `{ accessToken, refreshToken, user }`.
  - `POST /api/auth/refresh` — Validates refresh token against DB hash, rotates refresh token, and returns a new `{ accessToken, refreshToken }`.
  - `POST /api/auth/logout` — Revokes the refresh token in MongoDB.
  - `GET /api/auth/me` — Protected route verifying the active access token.
- **Automatic Client Refresh**: `frontend/src/services/api.js` catches `401` responses, calls `POST /api/auth/refresh` once (with concurrent request locking), updates `localStorage`, and retries the original request transparently.

### Rate Limiting (`express-rate-limit`)
Configured in `backend/middleware/rateLimiter.js` (with `app.set('trust proxy', 1)` in `server.js` for Render/Nginx compatibility):
- **`apiLimiter`** (`/api/*`): `100` requests per `15 minutes` per IP.
- **`authLimiter`** (`/api/auth/login`, `/register`, `/refresh`): `20` requests per `15 minutes` per IP (returns HTTP `429 Too Many Requests`).

---

## 2. Password Hashing using bcrypt

Implemented centrally in `backend/models/User.js`:
- **Pre-save Mongoose Middleware**: `userSchema.pre('save')` automatically generates a 10-round salt (`bcrypt.genSalt(10)`) and hashes `this.password` whenever the password is created or modified.
- **Verification Method**: `userSchema.methods.matchPassword(enteredPassword)` verifies plain-text login/password-change inputs against the stored bcrypt hash via `bcrypt.compare()`.
- **Output Sanitization**: `userSchema.methods.toJSON()` automatically strips `password` and `refreshTokens` before serializing JSON responses.

---

## 3. Backend Deployment using Render

The project includes a Render Blueprint (`render.yaml`) at the repository root.

### Option A: Blueprint Deploy (Recommended)
1. Push your repository to GitHub.
2. Log in to [Render Dashboard](https://dashboard.render.com) -> **New +** -> **Blueprint**.
3. Connect your GitHub repository (`mayankkd/CreatorHUb`). Render automatically reads `render.yaml`.
4. Fill in the prompted environment variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string (`mongodb+srv://...`).
   - `FRONTEND_URL`: Your deployed Vercel frontend URL (e.g., `https://creatorhub-frontend.vercel.app`).
5. Click **Apply**. Render deploys the Node service and monitors `/api/health`.

### Option B: Manual Web Service Setup on Render
1. **New +** -> **Web Service** -> Connect GitHub repo.
2. **Root Directory**: `backend`
3. **Build Command**: `npm install`
4. **Start Command**: `npm start`
5. **Health Check Path**: `/api/health`
6. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `PORT` = `5001`
   - `MONGO_URI` = `mongodb+srv://<user>:<password>@cluster0.mongodb.net/creatorhub`
   - `JWT_SECRET` = `<strong_random_secret>`
   - `JWT_REFRESH_SECRET` = `<another_strong_random_secret>`
   - `JWT_EXPIRES_IN` = `15m`
   - `JWT_REFRESH_EXPIRES_IN` = `7d`
   - `FRONTEND_URL` = `https://your-vercel-app.vercel.app`

---

## 4. Frontend Deployment using Vercel

The project includes `frontend/vercel.json` for Vite + React Router SPA routing.

### Steps to Deploy on Vercel
1. Log in to [Vercel Dashboard](https://vercel.com) -> **Add New...** -> **Project**.
2. Import your GitHub repository (`mayankkd/CreatorHUb`).
3. Configure Project Settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add Environment Variable:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`
5. Click **Deploy**.
6. Once deployed, copy the live Vercel URL and set it as `FRONTEND_URL` in Render's backend environment variables.

---

## 5. Docker Containerization

The application is containerized across 3 services in `docker-compose.yml`:
- `mongodb` (`mongo:7` with persistent volume `mongodb_data`)
- `backend` (`./backend/Dockerfile` on `node:20-alpine`, port `5001`)
- `frontend` (`./frontend/Dockerfile` multi-stage `node:20-alpine` build + `nginx:1.27-alpine`, port `3000 -> 80`)

### Run with Docker Compose
```bash
# Build and start all containers in detached mode
docker compose up --build -d

# Optional: Seed demo Indian creator & admin accounts into Docker MongoDB
docker compose exec backend npm run seed

# Check running container status & health
docker compose ps

# View logs
docker compose logs -f

# Stop and remove containers (preserves database volume)
docker compose down
```

### Access Containerized Services
- **Frontend UI (Nginx)**: `http://localhost:3000`
- **Backend REST API**: `http://localhost:5001`
- **API Health Check**: `http://localhost:5001/api/health`
- **MongoDB**: `mongodb://localhost:27017/creatorhub`
