# E-Commerce Backend (WAMD TD–TP 3)
Student: <your name>

REST API with Node.js, Express, MongoDB (Mongoose), JWT, OAuth 2.0 (Google userinfo check) and express-rate-limit.

## Models
- Product: name, description, price, category, imageUrl, stock
- User: name, email (unique), passwordHash

## Endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public (5 / 15 min / IP) |
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| POST | /api/products | JWT |
| PUT | /api/products/:id | JWT |
| DELETE | /api/products/:id | JWT |
| GET | /api/oauth/profile | OAuth access token |

General limit: 100 requests / 15 min on /api.

## JWT
Login returns a token. Send it as `Authorization: Bearer <token>`. The middleware verifies signature and expiry with JWT_SECRET, otherwise 401.

## Run
1. `npm install`
2. Copy `.env.example` to `.env` and fill in MONGODB_URI and JWT_SECRET
3. (optional) `npm run seed`
4. `npm run dev` → http://localhost:3000
