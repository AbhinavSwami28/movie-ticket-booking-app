# Movie Ticket Booking App

A full-stack movie ticket booking application built with the MERN stack (MongoDB, Express, React, Node.js). Users can browse movies, select shows, choose seats, and book tickets with Stripe payment integration.

## Features

- **Authentication & Authorization** - JWT cookie-based auth with bcrypt password hashing
- **Role-Based Access Control** - Three roles: Admin, Partner, User
  - **Admin**: Manage movies, approve/manage theatres
  - **Partner**: Create theatres, manage shows
  - **User**: Browse movies, book tickets, view bookings
- **Movie Management** - Full CRUD for movies (Admin)
- **Theatre Management** - Partners can register theatres; Admins approve them
- **Show Management** - Partners create shows with seat capacity and pricing
- **Seat Selection** - Interactive seat selection with real-time availability
- **Razorpay Payment** - Secure checkout with Razorpay (UPI, cards, net banking)
- **Security** - Rate limiting, MongoDB injection protection, input sanitization

## Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express 5 | Server framework |
| MongoDB + Mongoose | Database & ODM |
| JWT + bcryptjs | Authentication |
| Razorpay | Payment processing |
| express-rate-limit | Rate limiting |
| express-mongo-sanitize | NoSQL injection protection |

### Frontend
| Technology | Purpose |
|---|---|
| React 19 + Vite | UI framework & build tool |
| Redux Toolkit | State management |
| React Router DOM v7 | Client-side routing |
| Ant Design | UI component library |
| Axios | HTTP client |
| Moment.js | Date formatting |

## Project Structure

```
movie-ticket-app/
├── docker-compose.yml         # Docker one-command setup
├── start.sh                   # Non-Docker setup & start script
├── client/                    # React frontend
│   ├── src/
│   │   ├── backend/           # API service functions
│   │   ├── components/        # Reusable components (Navbar, MovieCard, ProtectedRoute)
│   │   ├── pages/             # Page components
│   │   │   ├── Admin/         # Admin dashboard pages
│   │   │   ├── Partner/       # Partner dashboard pages
│   │   │   └── User/          # User pages (bookings)
│   │   └── redux/             # Redux store & slices
│   └── package.json
├── server/                    # Express backend
│   ├── controllers/           # Route handlers
│   ├── middlewares/            # Auth & role middleware
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API route definitions
│   ├── dbConfig.js            # MongoDB connection
│   ├── index.js               # Server entry point
│   ├── .env.example           # Environment variable template
│   └── package.json
└── README.md
```

## Prerequisites

- **Docker** (recommended) — [Install Docker Desktop](https://www.docker.com/products/docker-desktop/) — no other dependencies needed
- OR **Node.js** >= 20.x + **MongoDB** for non-Docker setup
- **Razorpay Account** — For payment processing ([Sign up](https://dashboard.razorpay.com/signup))

## Quick Start with Docker (Recommended)

The easiest way to run the app. You only need Docker — no Node.js, MongoDB, or nvm required.

```bash
git clone https://github.com/abhinav-swami28/movie-ticket-booking-app.git
cd movie-ticket-booking-app
cp server/.env.example server/.env
# Edit server/.env with your Razorpay keys (see Razorpay Setup below)
docker compose up
```

That's it. Docker will:
1. Pull and start a MongoDB container
2. Build and start the Express backend (port 8001)
3. Build and start the Vite frontend (port 5173)
4. Seed default users, movies, and shows on first run

Once running:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8001
- **MongoDB**: localhost:27017

To stop: `Ctrl+C` or `docker compose down`
To reset database: `docker compose down -v` (removes the mongo-data volume)

## Quick Start without Docker

If you prefer running natively (requires Node.js >= 20 and MongoDB):

```bash
git clone https://github.com/abhinav-swami28/movie-ticket-booking-app.git
cd movie-ticket-booking-app
chmod +x start.sh
./start.sh
```

The script will check Node.js, install/start MongoDB, install dependencies, setup `.env`, seed default data, and start both servers.

## Manual Installation

If you prefer to set things up manually:

### 1. Clone the repository

```bash
git clone https://github.com/AbhinavSwami28/movie-ticket-booking-app.git
cd movie-ticket-booking-app
```

### 2. Setup the server

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` with your actual values:

```env
MONGO_DB_URL=mongodb://localhost:27017/movie-ticket-app
JWT_SECRET=your_jwt_secret_key_here
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Setup the client

```bash
cd ../client
npm install
```

### 4. Start the application

Open two terminal windows:

**Terminal 1 - Backend** (from `server/` directory):
```bash
node index.js
```

**Terminal 2 - Frontend** (from `client/` directory):
```bash
npm run dev
```

The app will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8001

## API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | Public | Register user/partner |
| POST | `/login` | Public | Login |
| GET | `/current-user` | Auth | Get current user |
| POST | `/logout` | Auth | Logout |

### Movies (`/api/movie`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/add` | Admin | Add a movie |
| PUT | `/update` | Admin | Update a movie |
| DELETE | `/delete-movie/:id` | Admin | Delete a movie |
| GET | `/all` | Public | Get all movies |
| GET | `/:id` | Public | Get movie by ID |

### Theatres (`/api/theatre`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/add` | Partner/Admin | Add a theatre |
| GET | `/all` | Partner/Admin | Get all theatres |
| POST | `/get-all-theatres-by-owner` | Partner | Get own theatres |
| PUT | `/update` | Partner/Admin | Update a theatre |
| PUT | `/delete` | Partner/Admin | Delete a theatre |

### Shows (`/api/shows`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/add` | Partner/Admin | Create a show |
| POST | `/delete` | Partner/Admin | Delete a show |
| PUT | `/update` | Partner/Admin | Update a show |
| POST | `/get-all-theatres-by-movie` | Public | Get theatres showing a movie |
| POST | `/get-show-by-id` | Public | Get show details |
| POST | `/get-all-shows` | Partner/Admin | Get all shows for a theatre |

### Bookings (`/api/booking`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/create-order` | User | Create Razorpay order |
| POST | `/verify-payment` | User | Verify Razorpay payment signature |
| POST | `/get-user-bookings` | Auth | Get user's bookings |

## Razorpay (Test Mode)

### Why Test Mode?

Razorpay is integrated in **test mode** because this application runs entirely on localhost and is not deployed to a public server. Razorpay's live mode requires a publicly hosted website with a verified business, which is not applicable for a local development/demo project. Test mode is functionally identical to live mode — the checkout modal, payment flow, signature verification, and booking confirmation all work exactly the same — the only difference is that no real money is charged.

### Setup

1. Create a [Razorpay account](https://dashboard.razorpay.com/signup) (free — requires Indian phone number)
2. You'll land on the **Test Mode** dashboard by default (toggle in the top-left shows "Test Mode")
3. Go to **Account & Settings** > **API Keys** > **Generate Key**
4. Copy the **Key ID** (`rzp_test_...`) and **Key Secret** into your `server/.env`:
   ```env
   RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
   RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxx
   ```

### Testing Payments

When you click "Pay Now" on the booking page, the Razorpay checkout modal opens. Use any of these test credentials:

**Credit/Debit Card:**
| Field | Value |
|-------|-------|
| Card Number | `4111 1111 1111 1111` |
| Expiry | Any future date (e.g., `12/30`) |
| CVV | Any 3 digits (e.g., `123`) |
| Name | Any name |
| OTP (if prompted) | `1234` |

**UPI:**
| UPI ID | Result |
|--------|--------|
| `success@razorpay` | Payment succeeds |
| `failure@razorpay` | Payment fails |

**Net Banking:**
- Select any bank from the list
- Razorpay redirects to a mock bank page
- Click "Success" or "Failure" to simulate the outcome

**Wallets:**
- Select any wallet (Paytm, PhonePe, etc.)
- Mock page appears — click "Success" to complete

> **Note:** No real money is ever charged in test mode. All transactions are simulated. The Razorpay checkout modal, HMAC signature verification, and booking confirmation work identically to production — only the payment is simulated.

### Switching to Live Mode (if deploying)

To accept real payments, you would need to:
1. Complete Razorpay's KYC verification
2. Deploy the app to a public URL
3. Generate live API keys from the Razorpay Dashboard (switch to "Live Mode")
4. Replace `rzp_test_...` with `rzp_live_...` in your `.env`

## Default Accounts

Three default accounts are created automatically on first startup. Use these to test the app immediately:

| Role | Email | Password | Dashboard |
|------|-------|----------|-----------|
| **Admin** | `admin@movie.com` | `admin123` | `/admin` — Manage movies, approve theatres |
| **User** | `user@movie.com` | `user123` | `/home` — Browse movies, book tickets |
| **Partner** | `partner@movie.com` | `partner123` | `/partner` — Manage theatres and shows |

You can also register new accounts via the `/register` page.

## License

ISC
