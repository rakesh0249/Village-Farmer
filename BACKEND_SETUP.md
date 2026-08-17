# Village Farmer Backend Setup

## Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing
- CORS

## 1. Backend

Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env` and set:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/village_farmer
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Then run:

```bash
npm run dev
```

Health check:

`http://localhost:5000/api/health`

## 2. Frontend

Open another terminal in `frontend`:

```bash
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Then:

```bash
npm run dev
```

## API

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

### Owner listings
Categories:
- `tractor`
- `harvesting`
- `irrigation`
- `farming-tool`

Endpoints:
- GET `/api/owners/:category`
- GET `/api/owners/:category/:id`
- POST `/api/owners/:category` (JWT required)
- PUT `/api/owners/:category/:id` (JWT + owner only)
- DELETE `/api/owners/:category/:id` (JWT + owner only)

The frontend has been updated to use these APIs instead of localStorage for account and owner listing data.
