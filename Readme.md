# Apex Moto – Motorcycle E-Commerce (Frontend + Backend)

**Student:** `<Your Full Name>`
**Course:** WAMD – TD–TP 2 (React frontend) and TD–TP 3 (backend API)
**GitHub repository:** `<link to your repository>`

## 1. Description

Apex Moto is a full-stack motorcycle shop. Customers can browse 12 categories of motorcycles, filter and sort them, view detailed specifications, save favourites, fill a cart, apply discount codes, create an account and go through a checkout.

The project has two parts that run at the same time and talk to each other over HTTP:

```text
Browser (React shop, :5173)  <-- JSON over HTTP -->  Express API (:3000)  <-->  MongoDB Atlas
```

| Part | Folder | Role |
|---|---|---|
| Frontend | `moto-shop/` | Interface: pages, filters, cart, wishlist, checkout |
| Backend | `ecommerce-backend/` | REST API: products, users, JWT authentication, rate limiting, OAuth 2.0 check |
| Database | MongoDB Atlas | Stores products and users |

## 2. Features

### Shop (frontend)

- **12 categories:** Sport, Classic, Street/Naked, Scooters, Delivery, Touring, Adventure/Trail, Cruisers, Dirt/Motocross, Electric, Utility & Commercial, Mopeds & Small.
- **Search** by name, brand, model or category (navigation bar).
- **Filters** that can be combined: category, brand, price range, engine capacity, minimum top speed, maximum fuel consumption, condition (new/used), engine type, transmission, intended use, colour, in-stock only. One click resets everything.
- **Sorting:** most popular, price (low to high and high to low), newest arrivals, customer rating.
- **Homepage:** hero section, category cards, top-rated, best sellers, special offers, popular brands, "why shop with us", testimonials, footer.
- **Product cards** with image, brand and model, category, price and discount, engine capacity, top speed, stock status, rating, details button, add-to-cart and wishlist buttons.
- **Product page** with photo gallery, colour selection, full specification table, quantity and related motorcycles.
- **Cart** with quantity changes (limited by stock), removal, totals and discount codes. It is saved between page refreshes.
- **Checkout** with customer information, delivery address, payment method, validation, and a clear separation between the motorcycle price and the optional delivery fee.
- **Wishlist**, **account registration and login**, loading and empty states, error messages, responsive layout (desktop, tablet, mobile) and accessible forms.

### API (backend)

- Product CRUD stored in MongoDB.
- Registration and login with hashed passwords.
- JWT authentication protecting product creation, update and deletion.
- Rate limiting: 100 requests per 15 minutes for the API and 5 per 15 minutes for login.
- OAuth 2.0 (Google, OpenID Connect with PKCE) access-token validation.
- Consistent JSON responses, input validation and proper HTTP status codes.

## 3. Technologies

### Frontend

| Technology | Purpose |
|---|---|
| React 18 | Component-based interface |
| Vite 5 | Development server and build tool |
| React Router 6 | Pages without reloading (`/shop`, `/product/:id`, `/cart`...) |
| Context API + `useReducer` | Shared state for cart, wishlist, discount code and logged-in user |
| localStorage | Keeps cart, wishlist, discount code and login after refresh |
| CSS (custom) | Black / white / charcoal / red design, responsive grid |
| `fetch` | Calls the backend API |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for the server |
| Express.js 4 | Routes and middleware |
| MongoDB Atlas + Mongoose | Database, schemas and validation |
| bcryptjs | Password hashing |
| jsonwebtoken | Creating and verifying JWTs |
| dotenv | Environment variables |
| cors | Allows the React origin to call the API |
| express-rate-limit | Request limiting |
| OAuth 2.0 / OpenID Connect (Google) | Third-party sign-in tested with Postman or Thunder Client |

### Tools

Git and GitHub, VS Code, Thunder Client (or Postman), MongoDB Atlas.

## 4. Project structure

```text
moto-shop/                          # FRONTEND
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                    # loads products from the API, then renders the app
    ├── App.jsx                     # routes
    ├── styles.css
    ├── assets/
    │   ├── hero.jpeg               # homepage hero photo
    │   └── motos/                  # motorcycle photos (see section 8)
    ├── data/
    │   └── motorcycles.js          # categories, helpers, loadProducts() (API client)
    ├── context/
    │   └── Store.jsx               # cart, wishlist, discount code, user, auth calls
    ├── components/
    │   ├── Navbar.jsx  Footer.jsx  ProductCard.jsx  MotoImage.jsx  Stars.jsx
    └── pages/
        ├── Home.jsx  Shop.jsx  Product.jsx  Cart.jsx  Checkout.jsx
        └── Wishlist.jsx  Auth.jsx  (Login and Register)

ecommerce-backend/                  # BACKEND
├── server.js                       # connects to MongoDB, then starts the server
├── app.js                          # Express app: cors, json, rate limit, routes
├── seed.js                         # inserts the 26 sample motorcycles
├── package.json
├── .env                            # secrets (NOT committed)
├── .env.example
├── config/db.js                    # MongoDB connection
├── models/                         # Product.js, User.js
├── routes/                         # auth.js, products.js, oauth.js
└── middleware/                     # authMiddleware, rateLimiters, errorHandler, asyncHandler
```

## 5. Installation and execution

### Prerequisites

- Node.js 18 or newer (`node -v`)
- A MongoDB Atlas account (or a local MongoDB Community Server)
- Git

### Step 1: MongoDB Atlas

1. Create a free cluster at `mongodb.com/atlas`.
2. **Database Access:** create a user with a password.
3. **Network Access:** add your IP address (or `0.0.0.0/0` for testing only).
4. **Connect → Drivers:** copy the connection string and add the database name, for example:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/ecommerce?retryWrites=true&w=majority`

Local alternative: `mongodb://127.0.0.1:27017/ecommerce`.

### Step 2: Backend

```bash
cd ecommerce-backend
npm install
cp .env.example .env        # then edit .env (see section 6)
npm run seed                # inserts 26 motorcycles (deletes existing products)
npm run dev                 # http://localhost:3000
```

Expected output:

```text
MongoDB connected
Server running on http://localhost:3000
```

### Step 3: Frontend (in a second terminal)

```bash
cd moto-shop
npm install
npm run dev                 # http://localhost:5173
```

Open `http://localhost:5173`. The backend must be running first, otherwise the page shows "Cannot load motorcycles".

## 6. Environment variables

### Backend (`ecommerce-backend/.env`, never committed)

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1h
CLIENT_URL=http://localhost:5173
OAUTH_USERINFO_URL=https://openidconnect.googleapis.com/v1/userinfo
```

| Variable | Description |
|---|---|
| `PORT` | Port of the API |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `JWT_EXPIRES_IN` | Token lifetime |
| `CLIENT_URL` | Allowed React origin for CORS |
| `OAUTH_USERINFO_URL` | Provider endpoint used to validate OAuth access tokens |

### Frontend (optional)

`VITE_API_URL` changes the API address. The default is `http://localhost:3000/api`.

## 7. How the frontend and backend work together

1. When the page opens, `main.jsx` calls `loadProducts()`, which fetches `GET /api/products` and fills the product list used by every page.
2. Filters, search and sorting run in the browser on that list.
3. Registration and login call `POST /api/auth/register` and `POST /api/auth/login`. The returned JWT is stored with the user in localStorage.
4. Product creation, update and deletion exist only in the API (see section 9) and need a token. The shop has no admin screen; use Thunder Client or Postman for those requests.

## 8. Motorcycle photos

Put photos in `src/assets/motos/`. A photo is matched to a bike when its file name contains the **brand and model**, ignoring capitals, spaces and symbols:

```text
Honda Grom.jpg            -> Honda Grom
Yamaha MT-07.jpeg         -> Yamaha MT-07
Yamaha MT-07 2.jpeg       -> second gallery photo of the MT-07
Kawasaki Ninja ZX-6R.jpg  -> Kawasaki Ninja ZX-6R
```

If a bike has no photo, a drawn placeholder is shown, so nothing breaks. A product can also have a full image address in its `imageUrl` field.

## 9. API reference

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Public |
| POST | `/api/auth/login` | Log in and receive a JWT | Public (5 requests / 15 min / IP) |
| GET | `/api/products` | List products (optional `?category=sport`) | Public |
| GET | `/api/products/:id` | Get one product | Public |
| POST | `/api/products` | Create a product | JWT required |
| PUT | `/api/products/:id` | Update a product | JWT required |
| DELETE | `/api/products/:id` | Delete a product | JWT required |
| GET | `/api/oauth/profile` | Validate an OAuth 2.0 access token | OAuth access token |

### Database models

**Product:** `name`, `description`, `price`, `category`, `imageUrl`, `stock` (required by the assignment), plus optional fields used by the shop: `brand`, `cc`, `topSpeed`, `condition`, `engine`, `transmission`, `use`, `consumption`, `colors`, `rating`, `reviews`, `year`, `discount`.

**User:** `name`, `email` (unique, lowercase), `passwordHash` (bcrypt hash, the password is never stored).

### HTTP status codes

| Code | Meaning |
|---|---|
| 200 | Successful retrieval, update, delete or login |
| 201 | Resource created |
| 400 | Invalid input or invalid ID |
| 401 | Missing or invalid token, or wrong credentials |
| 404 | Product or route not found |
| 409 | Email already registered |
| 429 | Too many requests |
| 500 | Unexpected server error |

## 10. Authentication (JWT)

1. The user logs in with an email and password.
2. The server compares the password with the stored bcrypt hash and returns a signed JWT (valid for `JWT_EXPIRES_IN`).
3. For protected endpoints the client sends `Authorization: Bearer <JWT_TOKEN>`.
4. `authMiddleware.js` verifies the signature and expiry with `JWT_SECRET`; a missing, invalid or expired token gets **401 Unauthorized**.

Failed logins always return the same message ("Invalid email or password") so the API does not reveal whether an email exists.

## 11. Rate limiting

| Limiter | Applies to | Limit |
|---|---|---|
| General | every `/api` route | 100 requests per 15 minutes per IP |
| Login | `POST /api/auth/login` | 5 requests per 15 minutes per IP |

Exceeding a limit returns **429 Too Many Requests**. Counters are kept in memory, so restarting the backend resets them.

## 12. OAuth 2.0 (Google, OpenID Connect with PKCE)

An OAuth access token is issued by the provider (Google), not by this application, so it is **not** an application JWT and `authMiddleware.js` cannot verify it. `GET /api/oauth/profile` validates it by sending it to Google's userinfo endpoint.

**Getting credentials:** in `console.cloud.google.com`, create a project, configure the OAuth consent screen (External, add yourself as a test user), then create an **OAuth client ID** of type *Web application* with the redirect URI `https://oauth.pstmn.io/v1/callback`. Keep the Client ID and Secret out of GitHub.

**Getting a token in Postman:** Authorization tab → OAuth 2.0:

| Field | Value |
|---|---|
| Grant type | Authorization Code (With PKCE) |
| Callback URL | `https://oauth.pstmn.io/v1/callback` |
| Auth URL | `https://accounts.google.com/o/oauth2/v2/auth` |
| Access Token URL | `https://oauth2.googleapis.com/token` |
| Scope | `openid email profile` |
| Code Challenge Method | SHA-256 |

Then send `GET http://localhost:3000/api/oauth/profile` with the token. Expected: 200 with a valid token, 401 with no token or an invalid token.

## 13. Shop rules

- **Discount codes:** `RIDE10` (10% off the cart) and `WELCOME250` ($250 off).
- **Delivery:** home delivery adds a $150 fee, shown separately from the motorcycle price; store pickup is free.
- **Payment methods** (configurable list in `Checkout.jsx`): credit/debit card, bank transfer, pay on delivery or pickup.
- **Stock:** quantities cannot exceed the available stock; out-of-stock bikes cannot be added to the cart.
- **Saved in localStorage:** `moto_cart`, `moto_wish`, `moto_code`, `moto_user`.

## 14. Testing the API

Use Postman or Thunder Client. For requests with a body, add the header `Content-Type: application/json`.

| Test | Request | Expected |
|---|---|---|
| Register | `POST /api/auth/register` `{"name":"Conan","email":"conan@test.com","password":"123456"}` | 201 |
| Duplicate email | same request again | 409 |
| Login | `POST /api/auth/login` `{"email":"conan@test.com","password":"123456"}` | 200 and a `token` |
| Wrong password | `POST /api/auth/login` with a wrong password | 401 |
| List products | `GET /api/products` | 200 |
| One product | `GET /api/products/<id>` | 200 |
| Create | `POST /api/products` with `Authorization: Bearer <token>` and `{"name":"Ninja 400","description":"Sport bike","price":5799,"category":"sport","stock":8}` | 201 |
| Update | `PUT /api/products/<id>` with the token and `{"price":5499}` | 200 |
| Delete | `DELETE /api/products/<id>` with the token | 200 |
| No token | `POST /api/products` without the header | 401 |
| Invalid token | `Authorization: Bearer abc` | 401 |
| Invalid ID | `GET /api/products/123` | 400 |
| Unknown ID | `GET /api/products/64b7f0c2a1b2c3d4e5f6a7b8` | 404 |
| Missing fields | `POST /api/products` with the token and `{"name":"X"}` | 400 |
| General limit | 101 requests to `GET /api/products` in 15 minutes | 429 on the 101st |
| Login limit | 6 login requests in 15 minutes | 429 on the 6th |

## 15. Troubleshooting

| Problem | Cause and fix |
|---|---|
| Page shows "Cannot load motorcycles" | The backend is not running, or `CLIENT_URL` / `VITE_API_URL` is wrong. Start the backend and reload. |
| `querySrv ETIMEOUT` | DNS cannot resolve the Atlas address. Add `dns.setServers(['8.8.8.8','1.1.1.1'])` at the top of `config/db.js`, or use the standard `mongodb://` connection string. |
| "Could not connect to any servers" | Your IP is not in Atlas **Network Access**. Add it and wait until it is Active. |
| `bad auth` | Wrong database user or password in `MONGODB_URI`. |
| `EADDRINUSE :::3000` | Another process uses port 3000. Run `fuser -k 3000/tcp`, then restart. |
| `JWT_SECRET is missing` | `.env` is missing or not saved. |
| A photo does not appear | Its file name does not contain the exact brand and model. Rename it. |
| Old cart items disappear | Product ids come from MongoDB. Clear `moto_cart` and `moto_wish` in the browser's local storage. |
| 429 responses | A rate limit was reached. Restart the backend. |

## 16. Security notes

- `.env` is in `.gitignore` and is never committed; `.env.example` contains placeholders only.
- Passwords are hashed with bcrypt; plaintext passwords are never stored or returned.
- Private endpoints require a valid JWT; input is validated by the routes and the Mongoose schemas.
- Error responses never expose secrets, stack traces or internal details.
- CORS only allows the configured React origin.

## 17. Limitations and possible improvements

- Checkout is a demonstration: it does not save orders or process payments (outside the assignment scope).
- No administrator role or admin screen: any logged-in user can create, update or delete products through the API. Role-based authorization would be the next step.
- The OAuth route validates tokens but is not connected to the shop's login screen.
- Rate-limit counters are in memory (they reset on restart and are not shared between servers).
- Possible additions: order history, real payment provider, product management page, image upload.
