# Movie Ticket Booking Application - Project Report

## Table of Contents

1. [Requirement Gathering](#1-requirement-gathering)
   - 1.1 [Functional Requirements](#11-functional-requirements)
   - 1.2 [Non-Functional Requirements](#12-non-functional-requirements)
   - 1.3 [Users and Use Cases](#13-users-and-use-cases)
   - 1.4 [Use Case Diagram](#14-use-case-diagram)
   - 1.5 [Feature Set](#15-feature-set)
2. [Payments Integration](#2-payments-integration)
   - 2.1 [How Payment Gateways Work](#21-how-payment-gateways-work)
   - 2.2 [Payment Flow in This Application](#22-payment-flow-in-this-application)
   - 2.3 [Security and Standards - PCI DSS](#23-security-and-standards---pci-dss)
   - 2.4 [Role of Webhooks](#24-role-of-webhooks)
   - 2.5 [HTTP Tunneling for Local Development](#25-http-tunneling-for-local-development)
   - 2.6 [Razorpay vs Stripe Integration](#26-razorpay-vs-stripe-integration)
3. [Security](#3-security)
   - 3.1 [Password Hashing with bcrypt](#31-password-hashing-with-bcrypt)
   - 3.2 [Salt and Encryption](#32-salt-and-encryption)
   - 3.3 [API Rate Limiting - express-rate-limit](#33-api-rate-limiting---express-rate-limit)
   - 3.4 [NoSQL Injection Prevention - express-mongo-sanitize](#34-nosql-injection-prevention---express-mongo-sanitize)
   - 3.5 [Hiding Server Details - helmet](#35-hiding-server-details---helmet)
   - 3.6 [JWT Cookie-Based Authentication](#36-jwt-cookie-based-authentication)
4. [Deployment Flow](#4-deployment-flow)
   - 4.1 [Code Management with GitHub](#41-code-management-with-github)
   - 4.2 [Backend Deployment on Render](#42-backend-deployment-on-render)
   - 4.3 [Frontend Deployment on Netlify](#43-frontend-deployment-on-netlify)
   - 4.4 [Handling CORS Issues](#44-handling-cors-issues)
   - 4.5 [Environment Variables in Production](#45-environment-variables-in-production)
5. [Technologies Used](#5-technologies-used)
   - 5.1 [MERN Stack Overview](#51-mern-stack-overview)
   - 5.2 [MongoDB](#52-mongodb)
   - 5.3 [Express.js](#53-expressjs)
   - 5.4 [React.js](#54-reactjs)
   - 5.5 [Node.js](#55-nodejs)
   - 5.6 [Supporting Technologies](#56-supporting-technologies)
   - 5.7 [Real-World Applications](#57-real-world-applications)
6. [Conclusion](#6-conclusion)
   - 6.1 [Key Takeaways](#61-key-takeaways)
   - 6.2 [Practical Applications](#62-practical-applications)
   - 6.3 [Limitations and Suggestions for Improvement](#63-limitations-and-suggestions-for-improvement)
7. [References](#7-references)

---

## 1. Requirement Gathering

### 1.1 Functional Requirements

Functional requirements describe what the system should do - the specific behaviors, features, and functions that the application must provide to its users.

**Table 1.1: Functional Requirements**

| Req. ID | Requirement | Description | Priority |
|---------|-------------|-------------|----------|
| FR-01 | User Registration | Users must be able to register with name, email, password, and role selection (user/partner) | High |
| FR-02 | User Login | Registered users must be able to authenticate using email and password | High |
| FR-03 | User Logout | Authenticated users must be able to securely log out, clearing their session | High |
| FR-04 | Role-Based Access | The system must enforce three distinct roles: Admin, Partner, and User with separate permissions | High |
| FR-05 | Browse Movies | Users must be able to view all available movies with details (title, genre, duration, rating, language, release date) | High |
| FR-06 | View Movie Details | Users must be able to view detailed information about a specific movie | High |
| FR-07 | Movie Management (Admin) | Admins must be able to add, update, and delete movies from the catalog | High |
| FR-08 | Theatre Registration (Partner) | Partners must be able to register their theatres with name, address, email, and phone | High |
| FR-09 | Theatre Approval (Admin) | Admins must be able to approve or reject partner-submitted theatres via the `isActive` flag | High |
| FR-10 | Show Management (Partner) | Partners must be able to create, update, and delete shows for their own theatres, specifying movie, date, time, seats, and ticket price | High |
| FR-11 | Theatre & Show Browsing | Users must be able to view all theatres showing a specific movie on a given date, grouped by theatre | High |
| FR-12 | Seat Selection | Users must be able to view a visual seat map, see available/booked seats, and select multiple seats | High |
| FR-13 | Payment Processing | Users must be able to pay for selected seats via Stripe payment gateway | High |
| FR-14 | Booking Confirmation | After successful payment, the system must confirm the booking, update seat availability, and display a success page | High |
| FR-15 | Booking History | Users must be able to view their past bookings with show, movie, theatre, seats, and amount details | Medium |
| FR-16 | Webhook Payment Verification | The system must handle Stripe webhook events to confirm payments server-side, independent of client-side verification | High |
| FR-17 | Pending Booking Sync | The system must be able to reconcile pending bookings by checking Stripe session status | Medium |

### 1.2 Non-Functional Requirements

Non-functional requirements define the quality attributes, constraints, and system properties that govern how the system performs its functions.

**Table 1.2: Non-Functional Requirements**

| Req. ID | Requirement | Description | Metric/Constraint |
|---------|-------------|-------------|-------------------|
| NFR-01 | Performance | API responses should be fast and efficient | Response time < 500ms for standard API calls |
| NFR-02 | Security - Password | User passwords must never be stored in plaintext | bcrypt hashing with salt rounds of 10 |
| NFR-03 | Security - Authentication | Sessions must be managed securely | JWT tokens stored in httpOnly cookies, 10-day expiry |
| NFR-04 | Security - Rate Limiting | APIs must be protected against brute force and DDoS | 100 requests per IP per 15-minute window |
| NFR-05 | Security - Injection Prevention | The system must guard against NoSQL injection attacks | express-mongo-sanitize on all inputs |
| NFR-06 | Security - Payment | Payment data must never touch the application server | Stripe hosted checkout (PCI DSS compliant) |
| NFR-07 | Scalability | The system should support horizontal scaling | Stateless API design, MongoDB as database |
| NFR-08 | Availability | The application should be highly available | Cloud deployment on Render/Netlify with auto-restart |
| NFR-09 | Usability | The UI must be intuitive and responsive | Ant Design component library, responsive layouts |
| NFR-10 | Maintainability | Code should follow MVC architecture with clear separation | Models, Routes, Controllers, Middlewares separation |
| NFR-11 | Data Integrity | Bookings must be atomic - no double-booking of seats | Seat conflict detection before confirming bookings |
| NFR-12 | Cross-Origin Support | Frontend and backend can run on different domains | CORS configuration with credentials support |

### 1.3 Users and Use Cases

The system defines three distinct user roles, each with specific responsibilities and access levels:

**Table 1.3: User Roles**

| Role | Description | Registration Method | Dashboard |
|------|-------------|-------------------|-----------|
| **User** (End Customer) | Browses movies, books tickets, makes payments, views booking history | Self-registration (default role) | `/home` - Movie browsing and booking |
| **Partner** (Theatre Owner) | Registers theatres, creates and manages shows for their theatres | Self-registration (selects "partner" role) | `/partner` - Theatre and show management |
| **Admin** (System Administrator) | Manages the entire platform - movies, theatre approvals, full oversight | Manual database entry (cannot register via API) | `/admin` - Movie and theatre management |

#### Use Cases by Actor

**User (End Customer):**
- UC-01: Register an account
- UC-02: Log in / Log out
- UC-03: Browse all movies
- UC-04: View movie details
- UC-05: View theatres and shows for a movie on a specific date
- UC-06: Select seats from the seat map
- UC-07: Pay for tickets via Stripe
- UC-08: View booking confirmation
- UC-09: View booking history

**Partner (Theatre Owner):**
- UC-10: Register as a partner
- UC-11: Log in / Log out
- UC-12: Add a new theatre
- UC-13: View own theatres
- UC-14: Update theatre details
- UC-15: Delete a theatre
- UC-16: Create a show for their theatre
- UC-17: Update show details
- UC-18: Delete a show
- UC-19: View all shows for their theatres

**Admin (System Administrator):**
- UC-20: Log in / Log out
- UC-21: Add a new movie to the catalog
- UC-22: Update movie information
- UC-23: Delete a movie
- UC-24: View all theatres
- UC-25: Approve or reject theatre registrations (toggle `isActive`)
- UC-26: Manage all theatres and shows

### 1.4 Use Case Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      Movie Ticket Booking System                            │
│                                                                             │
│  ┌──────────┐                                                               │
│  │          │───── UC-01: Register Account                                  │
│  │          │───── UC-02: Login / Logout                                    │
│  │   USER   │───── UC-03: Browse Movies                                     │
│  │(Customer)│───── UC-04: View Movie Details                                │
│  │          │───── UC-05: View Theatres & Shows by Movie + Date             │
│  │          │───── UC-06: Select Seats from Seat Map                        │
│  │          │───── UC-07: Pay via Stripe Checkout                           │
│  │          │───── UC-08: View Booking Confirmation                         │
│  │          │───── UC-09: View Booking History                              │
│  └──────────┘                                                               │
│                                                                             │
│  ┌──────────┐                                                               │
│  │          │───── UC-10: Register as Partner                               │
│  │          │───── UC-11: Login / Logout                                    │
│  │ PARTNER  │───── UC-12: Add Theatre                                       │
│  │ (Theatre │───── UC-13: View Own Theatres                                 │
│  │  Owner)  │───── UC-14: Update Theatre                                    │
│  │          │───── UC-15: Delete Theatre                                    │
│  │          │───── UC-16: Create Show ──────────── «include» ──► UC-13      │
│  │          │───── UC-17: Update Show                                       │
│  │          │───── UC-18: Delete Show                                       │
│  │          │───── UC-19: View Shows for Theatre                            │
│  └──────────┘                                                               │
│                                                                             │
│  ┌──────────┐                                                               │
│  │          │───── UC-20: Login / Logout                                    │
│  │          │───── UC-21: Add Movie                                         │
│  │  ADMIN   │───── UC-22: Update Movie                                      │
│  │          │───── UC-23: Delete Movie                                      │
│  │          │───── UC-24: View All Theatres                                 │
│  │          │───── UC-25: Approve / Reject Theatre                          │
│  │          │───── UC-26: Manage Theatres & Shows                           │
│  └──────────┘                                                               │
│                                                                             │
│  ┌──────────┐                                                               │
│  │  STRIPE  │───── UC-S1: Process Payment (Hosted Checkout)                 │
│  │ (External│───── UC-S2: Send Webhook Event (checkout.session.completed)   │
│  │  System) │                                                               │
│  └──────────┘                                                               │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Interaction Flow Diagram:**

```
   User                    Frontend (React)              Backend (Express)           Stripe              MongoDB
    │                           │                              │                      │                    │
    │── Browse Movies ─────────►│                              │                      │                    │
    │                           │── GET /api/movie/all ───────►│                      │                    │
    │                           │                              │── Movie.find() ─────►│                    │
    │                           │                              │◄── movies[] ─────────│                    │
    │                           │◄── movies JSON ──────────────│                      │                    │
    │◄── Display Movies ────────│                              │                      │                    │
    │                           │                              │                      │                    │
    │── Select Movie ──────────►│                              │                      │                    │
    │── Select Date ───────────►│                              │                      │                    │
    │                           │── POST /get-all-theatres ───►│                      │                    │
    │                           │     -by-movie                │── Show.find() ──────►│                    │
    │                           │                              │◄── shows[] ──────────│                    │
    │                           │◄── theatres+shows JSON ──────│                      │                    │
    │◄── Display Theatres ──────│                              │                      │                    │
    │                           │                              │                      │                    │
    │── Select Show ───────────►│                              │                      │                    │
    │── Select Seats ──────────►│                              │                      │                    │
    │── Click "Pay" ───────────►│                              │                      │                    │
    │                           │── POST /create-checkout ────►│                      │                    │
    │                           │     -session                 │── Create Booking ───►│                    │
    │                           │                              │      (pending)       │                    │
    │                           │                              │── Create Session ───►│                    │
    │                           │                              │◄── session.url ──────│                    │
    │                           │◄── redirect URL ─────────────│                      │                    │
    │── Redirect to Stripe ────►│                              │                      │                    │
    │                           │                              │                      │                    │
    │── Enter Card Details ────────────────────────────────────────────────────►│                    │
    │◄── Payment Processed ────────────────────────────────────────────────────│                    │
    │                           │                              │                      │                    │
    │── Redirect to /payment ──►│                              │◄── Webhook Event ────│                    │
    │     -success              │                              │     (async)          │                    │
    │                           │── POST /verify-payment ─────►│                      │                    │
    │                           │                              │── Update Booking ───►│                    │
    │                           │                              │   (completed)        │                    │
    │                           │                              │── Update Show ──────►│                    │
    │                           │                              │   (bookedSeats)      │                    │
    │                           │◄── booking confirmed ────────│                      │                    │
    │◄── Success Page ─────────│                              │                      │                    │
    │                           │                              │                      │                    │
```

### 1.5 Feature Set

**Table 1.4: Authentication & Authorization Features**

| # | Feature | Description | API Endpoint | Access Level |
|---|---------|-------------|-------------|-------------|
| 1 | User Registration | New users can sign up with name, email, password. Role defaults to "user"; "partner" can be selected. Admin registration is blocked via API. | `POST /api/auth/register` | Public |
| 2 | User Login | Authenticates user with email/password. Returns JWT token in httpOnly cookie. Token expires in 10 days. | `POST /api/auth/login` | Public |
| 3 | Session Validation | Validates JWT cookie and returns current user data (without password). Used by `ProtectedRoute` on frontend. | `GET /api/auth/current-user` | Authenticated |
| 4 | User Logout | Clears JWT cookie from browser. Uses `httpOnly`, `secure`, and `sameSite` flags. | `POST /api/auth/logout` | Authenticated |
| 5 | Role-Based Middleware | Reusable `requireRole()` middleware factory that generates role-checking middleware for any combination of roles. | Middleware layer | System |

**Table 1.5: Movie Management Features (Admin)**

| # | Feature | Description | API Endpoint | Access Level |
|---|---------|-------------|-------------|-------------|
| 1 | Add Movie | Admin can add a new movie with title, genre, duration, rating, description, poster URL, language, and release date | `POST /api/movie/add` | Admin only |
| 2 | Update Movie | Admin can edit any field of an existing movie | `PUT /api/movie/update` | Admin only |
| 3 | Delete Movie | Admin can permanently remove a movie from the catalog | `DELETE /api/movie/delete-movie/:id` | Admin only |
| 4 | List All Movies | Fetches all movies in the catalog. Used on the Home page. | `GET /api/movie/all` | Public |
| 5 | Get Single Movie | Fetches a specific movie by its MongoDB ObjectId | `GET /api/movie/:id` | Public |

**Table 1.6: Theatre Management Features (Partner/Admin)**

| # | Feature | Description | API Endpoint | Access Level |
|---|---------|-------------|-------------|-------------|
| 1 | Add Theatre | Partners register a theatre (name, address, email, phone). Owner is auto-set to the partner's ID. Theatres start as `isActive: false` pending admin approval. | `POST /api/theatre/add` | Partner / Admin |
| 2 | List All Theatres | Admin can view all theatres across the platform | `GET /api/theatre/all` | Partner / Admin |
| 3 | Get Own Theatres | Partners can view only their own theatres. Admins can view any owner's theatres. | `POST /api/theatre/get-all-theatres-by-owner` | Authenticated |
| 4 | Update Theatre | Modify theatre details. Partners can only update their own theatres. | `PUT /api/theatre/update` | Partner / Admin |
| 5 | Delete Theatre | Remove a theatre. Partners can only delete their own theatres. | `PUT /api/theatre/delete` | Partner / Admin |
| 6 | Approve Theatre | Admin toggles `isActive` flag to approve/reject a theatre | `PUT /api/theatre/update` | Admin only |

**Table 1.7: Show Management Features (Partner/Admin)**

| # | Feature | Description | API Endpoint | Access Level |
|---|---------|-------------|-------------|-------------|
| 1 | Create Show | Partners create a show by linking a movie to their theatre with date, time, total seats, and ticket price | `POST /api/shows/add` | Partner / Admin |
| 2 | Update Show | Modify show details (date, time, price, etc.). Partners can only edit shows in their own theatres. | `PUT /api/shows/update` | Partner / Admin |
| 3 | Delete Show | Remove a show. Partners can only delete shows from their own theatres. | `POST /api/shows/delete` | Partner / Admin |
| 4 | Get Shows by Theatre | View all shows for a specific theatre. Partners restricted to their own theatres. | `POST /api/shows/get-all-shows` | Partner / Admin |
| 5 | Get Theatres by Movie | Public API that returns all theatres showing a specific movie on a specific date, with shows grouped by theatre | `POST /api/shows/get-all-theatres-by-movie` | Public |
| 6 | Get Show Details | Fetch complete show information with populated movie and theatre data | `POST /api/shows/get-show-by-id` | Public |

**Table 1.8: Booking & Payment Features (User)**

| # | Feature | Description | API Endpoint | Access Level |
|---|---------|-------------|-------------|-------------|
| 1 | Seat Selection | Interactive grid-based seat map. Users click to select/deselect. Booked seats are greyed out and disabled. | Frontend component | User only |
| 2 | Create Checkout Session | Creates a pending booking in DB, then creates a Stripe Checkout Session with seat details, customer info, and booking metadata. Returns the Stripe-hosted checkout URL. | `POST /api/booking/create-checkout-session` | User only |
| 3 | Payment Processing | User is redirected to Stripe's hosted checkout page. Card details are entered directly on Stripe (never touching our server). | Stripe Hosted Checkout | External |
| 4 | Payment Verification | After payment, client calls verify endpoint. Server retrieves Stripe session, confirms payment status, updates booking to "completed", and marks seats as booked. | `POST /api/booking/verify-payment` | User only |
| 5 | Webhook Confirmation | Stripe sends a `checkout.session.completed` event to our webhook endpoint. Server verifies signature, finds booking, checks for seat conflicts, and confirms booking. | `POST /api/booking/webhook` | Stripe (server-to-server) |
| 6 | Sync Pending Booking | Reconciliation endpoint that checks a pending booking's Stripe session status and completes it if payment was received. | `POST /api/booking/sync-pending-booking` | User only |
| 7 | View Bookings | Users can view all their past bookings sorted by most recent, with full show, movie, and theatre details populated. | `POST /api/booking/get-user-bookings` | Authenticated |

**Table 1.9: Frontend Page Features**

| # | Page | Route | Description | Access |
|---|------|-------|-------------|--------|
| 1 | Landing Page | `/` | Marketing/welcome page for unauthenticated visitors | Public |
| 2 | Login | `/login` | Email/password authentication form | Public (redirects if logged in) |
| 3 | Register | `/register` | Registration form with role selection | Public (redirects if logged in) |
| 4 | Home | `/home` | Movie catalog with poster cards | User only |
| 5 | Single Movie | `/singleMovie/:id/` | Movie details with theatre/show listings by date | User only |
| 6 | Book Show | `/bookshow/:id` | Seat map, selection, and payment initiation | User only |
| 7 | Payment Success | `/payment-success` | Post-payment verification and confirmation display | User only |
| 8 | My Bookings | `/my-bookings` | Booking history list | User only |
| 9 | Admin Dashboard | `/admin` | Tabs for movie management and theatre approval | Admin only |
| 10 | Partner Dashboard | `/partner` | Theatre management, show creation via modal | Partner only |

---

## 2. Payments Integration

### 2.1 How Payment Gateways Work

A payment gateway is a technology service that acts as an intermediary between a merchant (our application) and the financial institutions that process the transaction. It securely authorizes credit/debit card payments for online transactions.

**The Payment Gateway Flow (Simplified):**

```
┌──────────┐    ┌──────────────┐    ┌─────────────────┐    ┌──────────────┐    ┌──────────┐
│          │    │              │    │                 │    │              │    │          │
│ Customer │───►│  Our Server  │───►│ Payment Gateway │───►│   Acquiring  │───►│  Card    │
│ (Browser)│    │  (Express)   │    │ (Stripe/Razorpay│    │     Bank     │    │ Network  │
│          │◄───│              │◄───│                 │◄───│              │◄───│(Visa/MC) │
│          │    │              │    │                 │    │              │    │          │
└──────────┘    └──────────────┘    └─────────────────┘    └──────────────┘    └──────────┘
                                                                                    │
                                                                               ┌────▼─────┐
                                                                               │ Issuing  │
                                                                               │   Bank   │
                                                                               │(Customer │
                                                                               │  Bank)   │
                                                                               └──────────┘
```

**Key Participants:**
1. **Customer** - Initiates the payment by entering card details
2. **Merchant Server** - Our Express backend that creates the payment session
3. **Payment Gateway** - Stripe/Razorpay that handles card data, encryption, and routing
4. **Acquiring Bank** - The merchant's bank that receives the funds
5. **Card Network** - Visa, Mastercard, RuPay that routes between banks
6. **Issuing Bank** - The customer's bank that debits the amount

### 2.2 Payment Flow in This Application

This application uses **Stripe Checkout** (hosted payment page), which is the most secure and PCI-compliant approach because card details never touch our server.

**Detailed Payment Flow:**

```
Step 1: User selects seats and clicks "Pay with Stripe"
         │
Step 2: Frontend sends POST /api/booking/create-checkout-session
         │   Payload: { amount, userId, showId, seats, showName, customerEmail }
         │
Step 3: Backend creates a PENDING booking in MongoDB
         │   Booking { show, user, seats, totalAmount, status: "pending" }
         │
Step 4: Backend creates Stripe Checkout Session
         │   stripe.checkout.sessions.create({
         │     payment_method_types: ["card"],
         │     line_items: [{ price_data: { currency: "inr", ... } }],
         │     mode: "payment",
         │     success_url: "http://localhost:5173/payment-success?session_id={...}",
         │     cancel_url: "http://localhost:5173/bookshow/{showId}",
         │     metadata: { bookingId, showId, userId, seats }
         │   })
         │
Step 5: Backend saves stripeSessionId to booking and returns session.url
         │
Step 6: Frontend redirects user to Stripe's hosted checkout page
         │   window.location.href = session.url
         │
Step 7: User enters card details ON STRIPE'S PAGE (not our server)
         │
Step 8: On success, Stripe redirects to /payment-success?session_id=cs_xxx
         │
Step 9: Frontend calls POST /api/booking/verify-payment { sessionId }
         │
Step 10: Backend retrieves session from Stripe, verifies payment_status === "paid"
         │
Step 11: Backend checks for seat conflicts (double-booking prevention)
         │
Step 12: Backend updates booking to "completed" and adds seats to show.bookedSeats
         │
Step 13: (Async) Stripe also sends webhook event to POST /api/booking/webhook
         │   This provides a redundant server-side confirmation
```

**Code Implementation** (from `server/routes/booking.route.js`):

The `create-checkout-session` endpoint creates the Stripe session with INR currency, includes billing address collection (required for Indian regulations), and stores the `bookingId` in Stripe's metadata for webhook reconciliation:

```javascript
const session = await stripe.checkout.sessions.create({
  payment_method_types: ["card"],
  line_items: [{
    price_data: {
      currency: "inr",
      product_data: {
        name: `Movie Ticket - ${showName || "Booking"}`,
        description: `Seats: ${seats.sort((a, b) => a - b).join(", ")}`,
      },
      unit_amount: amount * 100, // Stripe expects amount in paise
    },
    quantity: 1,
  }],
  mode: "payment",
  billing_address_collection: "required",
  success_url: `${CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${CLIENT_URL}/bookshow/${showId}`,
  metadata: { bookingId: booking._id.toString(), showId, userId, seats: JSON.stringify(seats) },
});
```

### 2.3 Security and Standards - PCI DSS

**PCI DSS (Payment Card Industry Data Security Standard)** is a set of security standards established by the PCI Security Standards Council (founded by Visa, Mastercard, American Express, Discover, and JCB) to ensure that all companies that process, store, or transmit credit card information maintain a secure environment.

**Table 2.1: PCI DSS Compliance Levels**

| Level | Description | Annual Transactions | Requirements |
|-------|-------------|-------------------|--------------|
| Level 1 | Largest merchants | > 6 million | Annual on-site audit, quarterly network scan |
| Level 2 | Large merchants | 1-6 million | Annual self-assessment, quarterly network scan |
| Level 3 | Medium merchants | 20,000-1 million | Annual self-assessment, quarterly network scan |
| Level 4 | Small merchants | < 20,000 | Annual self-assessment (recommended) |

**How Our App Achieves PCI Compliance:**

By using **Stripe Checkout (hosted)**, our application qualifies for **SAQ A** (the simplest Self-Assessment Questionnaire) because:

1. **Card data never touches our server** - The user enters card details directly on Stripe's hosted checkout page
2. **No card storage** - We only store Stripe session IDs and payment intent IDs, never card numbers
3. **TLS encryption** - All communication with Stripe occurs over HTTPS
4. **Webhook signature verification** - We verify the `stripe-signature` header using `stripe.webhooks.constructEvent()` to ensure webhook events genuinely come from Stripe

**Table 2.2: PCI DSS Requirements and How We Meet Them**

| PCI DSS Requirement | How Our App Addresses It |
|---------------------|--------------------------|
| Req 1: Install and maintain a firewall | Cloud hosting (Render) provides network-level firewalls |
| Req 3: Protect stored cardholder data | We don't store cardholder data at all - Stripe handles it |
| Req 4: Encrypt transmission of cardholder data | Stripe Checkout uses TLS; our API uses HTTPS in production |
| Req 6: Develop secure systems | Input validation, NoSQL injection prevention, rate limiting |
| Req 8: Assign unique IDs | JWT-based authentication with unique user IDs |
| Req 10: Track and monitor access | Booking audit trail in MongoDB with timestamps |

### 2.4 Role of Webhooks

Webhooks are HTTP callbacks - automated messages sent from one application to another when a specific event occurs. In the context of payments, webhooks provide a reliable server-to-server notification mechanism.

**Why Webhooks Are Essential for Payments:**

1. **Reliability**: The user's browser might close before the redirect to `success_url`. Without webhooks, the booking would remain "pending" forever.
2. **Server-to-server**: Webhooks bypass the client entirely - Stripe sends the event directly to our server.
3. **Idempotency**: Our webhook handler checks `if (booking.status === "completed")` to handle duplicate events gracefully.
4. **Asynchronous**: Webhook events may arrive before or after the client-side verification call.

**Webhook Flow:**

```
Stripe Server                          Our Server (POST /api/booking/webhook)
     │                                          │
     │── HTTP POST with JSON payload ──────────►│
     │   Headers: stripe-signature: t=xxx,v1=xxx│
     │   Body: { type: "checkout.session.       │
     │           completed", data: {...} }       │
     │                                          │── Verify signature using webhook secret
     │                                          │── Extract bookingId from metadata
     │                                          │── Find booking in MongoDB
     │                                          │── Check for seat conflicts
     │                                          │── Update booking to "completed"
     │                                          │── Update show.bookedSeats
     │◄── 200 OK { received: true } ───────────│
     │                                          │
```

**Webhook Implementation** (from `server/index.js`):

The webhook route is registered BEFORE `express.json()` middleware because Stripe requires the raw request body for signature verification:

```javascript
// Register webhook route with raw body parser BEFORE express.json()
app.post(
  "/api/booking/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    // ... process event
  }
);

// Apply JSON parser to all other routes AFTER webhook
app.use(express.json());
```

### 2.5 HTTP Tunneling for Local Development

When developing locally, your backend runs on `localhost:8001`, which is not accessible from the internet. Stripe's servers cannot send webhook events to `localhost`. This is where HTTP tunneling comes in.

**What is HTTP Tunneling?**

HTTP tunneling creates a secure tunnel from a public URL on the internet to your local machine. This allows external services (like Stripe) to reach your local development server.

**Table 2.3: HTTP Tunneling Tools**

| Tool | Command | Public URL Example |
|------|---------|-------------------|
| Stripe CLI | `stripe listen --forward-to localhost:8001/api/booking/webhook` | N/A (direct forwarding) |
| ngrok | `ngrok http 8001` | `https://abc123.ngrok.io` |
| localtunnel | `lt --port 8001` | `https://random.loca.lt` |

**Recommended: Stripe CLI** (used in this project)

The Stripe CLI is the official tool for local webhook testing. It intercepts webhook events from your Stripe test account and forwards them to your local endpoint:

```bash
# Install Stripe CLI
brew install stripe/stripe-cli/stripe

# Login to your Stripe account
stripe login

# Forward webhook events to local server
stripe listen --forward-to localhost:8001/api/booking/webhook

# Output: Ready! Your webhook signing secret is whsec_xxxxx
# Copy this secret to your .env file as STRIPE_WEBHOOK_SECRET
```

### 2.6 Razorpay vs Stripe Integration

**Table 2.4: Razorpay vs Stripe Comparison**

| Feature | Razorpay | Stripe |
|---------|----------|--------|
| **Primary Market** | India | Global |
| **Settlement Currency** | INR | 135+ currencies |
| **UPI Support** | Native | Via third-party |
| **Integration Complexity** | Moderate | Low (Checkout hosted) |
| **Webhooks** | Yes | Yes (with signature verification) |
| **Pricing** | 2% per transaction | 2% + GST for Indian cards |
| **PCI Compliance** | SAQ A (standard checkout) | SAQ A (hosted checkout) |
| **React Integration** | Razorpay Checkout.js script tag | Stripe Checkout redirect or @stripe/react-stripe-js |

**This project uses Stripe** because of its superior documentation, hosted checkout experience (no card data touches our server), and straightforward webhook verification.

**Razorpay Integration Reference:**

For Razorpay integration in a Node.js backend, the official documentation provides a server integration guide:
- Backend Integration: https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/ [1]
- React Integration FAQ: https://razorpay.com/docs/payments/server-integration/nodejs/faqs/#3-can-i-integrate-razorpay-checkout-with-reactjs [2]

Unlike Stripe's redirect approach, Razorpay uses a client-side checkout modal that opens on the merchant's page:

```javascript
// Razorpay React integration pattern (reference)
const options = {
  key: "rzp_test_xxx",
  amount: amount * 100, // Amount in paise
  currency: "INR",
  name: "Movie Tickets",
  order_id: orderId, // Created on server via razorpay.orders.create()
  handler: function (response) {
    // Verify payment on server
    verifyPayment(response.razorpay_payment_id, response.razorpay_signature);
  },
};
const rzp = new window.Razorpay(options);
rzp.open();
```

---

## 3. Security

### 3.1 Password Hashing with bcrypt

**bcrypt** is a password-hashing function designed by Niels Provos and David Mazières in 1999, based on the Blowfish cipher. It is specifically designed for password storage and is intentionally slow to make brute-force attacks computationally expensive.

**Why Not Plain Text or Simple Hashing (MD5/SHA)?**

| Method | Problem |
|--------|---------|
| Plain text | Immediate compromise if database is breached |
| MD5/SHA-256 | Vulnerable to rainbow table attacks; too fast for brute-force |
| bcrypt | Adaptive cost factor; resistant to rainbow tables via salting |

**How bcrypt Works:**

```
Input Password: "myPassword123"
         │
         ▼
┌─────────────────────┐
│   Generate Salt     │  bcrypt.genSalt(10)
│   (random string)   │  → "$2b$10$N9qo8uLOickgx2ZMRZoMye"
└─────────┬───────────┘
          │
          ▼
┌─────────────────────┐
│   Hash Password     │  bcrypt.hashSync("myPassword123", salt)
│   with Salt         │
│   (Blowfish-based)  │
│                     │
│   Runs 2^10 = 1024  │  ← "cost factor" of 10
│   iterations        │
└─────────┬───────────┘
          │
          ▼
  Stored Hash: "$2b$10$N9qo8uLOickgx2ZMRZoMye.IjfAkj53BsOygGrlnkPe2fQlLXOCm6"
               ^^^^  ^^  ^^^^^^^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
               algo  cost       salt (22 chars)        hash (31 chars)
```

**Implementation in This Project** (from `server/routes/user.route.js`):

Registration - hashing the password before saving:
```javascript
// Generate salt with cost factor 10
const salt = await bcrypt.genSalt(10);
// Hash password with the salt
const hashPwd = bcrypt.hashSync(req.body.password, salt);
req.body.password = hashPwd;
// Save user with hashed password
const newUser = await User(req.body);
await newUser.save();
```

Login - comparing the entered password with stored hash:
```javascript
const validPassword = await bcrypt.compare(req.body.password, user.password);
if (!validPassword) {
  return res.send({ success: false, message: "Sorry, invalid password entered!" });
}
```

### 3.2 Salt and Encryption

**What is a Salt?**

A salt is a random string of data that is combined with the password before hashing. Each user gets a unique salt, so even if two users have the same password, their hashes will be different.

**Table 3.1: Salt Impact on Security**

| Scenario | Password | Salt | Hash | Vulnerable to Rainbow Tables? |
|----------|----------|------|------|------------------------------|
| No salt | "password123" | (none) | `ef92b778...` | Yes - same hash for same password |
| Same salt | "password123" | "abc" | `7d2f3a1b...` | Partially - one table cracks all |
| **Unique salt (bcrypt)** | "password123" | `$2b$10$N9qo8u...` | `$2b$10$N9qo8u...IjfAk...` | **No - unique per user** |

**Encryption vs Hashing:**

| Property | Encryption | Hashing |
|----------|-----------|---------|
| **Reversible?** | Yes (with key) | No (one-way function) |
| **Purpose** | Protect data in transit/storage | Verify data integrity |
| **Use case** | HTTPS, database encryption | Password storage, checksums |
| **Example** | AES-256, RSA | bcrypt, SHA-256, Argon2 |

In this project, we use **hashing** (bcrypt) for passwords because we never need to retrieve the original password - we only need to verify that a user's input matches the stored hash.

### 3.3 API Rate Limiting - express-rate-limit

**express-rate-limit** is a middleware that limits repeated requests to APIs, preventing brute-force attacks, DDoS attempts, and API abuse.

**Implementation** (from `server/index.js`):

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15-minute window
  limit: 100,                 // Max 100 requests per window per IP
  message: "Too many requests, please try again later.",
});

app.use(limiter);  // Applied globally to all routes
```

**How It Works:**

```
Client IP: 192.168.1.100
         │
         │  Request #1   → ✅ Allowed (counter: 1/100)
         │  Request #2   → ✅ Allowed (counter: 2/100)
         │  ...
         │  Request #100 → ✅ Allowed (counter: 100/100)
         │  Request #101 → ❌ 429 Too Many Requests
         │                    "Too many requests, please try again later."
         │
         │  [15 minutes pass, counter resets]
         │
         │  Request #102 → ✅ Allowed (counter: 1/100)
```

**Table 3.2: Rate Limiting Configuration Options**

| Parameter | Value in Project | Purpose |
|-----------|-----------------|---------|
| `windowMs` | 15 * 60 * 1000 (15 min) | Time window for counting requests |
| `limit` | 100 | Maximum requests per window per IP |
| `message` | Custom error message | Response when limit is exceeded |
| `standardHeaders` | true (default) | Sends `RateLimit-*` headers in response |
| `legacyHeaders` | false (default) | Disables `X-RateLimit-*` headers |

### 3.4 NoSQL Injection Prevention - express-mongo-sanitize

**express-mongo-sanitize** sanitizes user-supplied data to prevent MongoDB Operator Injection attacks.

**The Threat - NoSQL Injection:**

In a MongoDB application, an attacker can inject query operators through user input:

```javascript
// Malicious login request
POST /api/auth/login
{
  "email": { "$gt": "" },     // Matches ALL users
  "password": { "$gt": "" }   // Matches ALL passwords
}

// Without sanitization, this becomes:
User.findOne({ email: { $gt: "" }, password: { $gt: "" } })
// Returns the first user in the collection!
```

**How express-mongo-sanitize Works:**

It strips any keys that start with `$` or contain `.` from `req.body`, `req.query`, and `req.params`:

```javascript
// Before sanitization:
req.body = { email: { "$gt": "" } }

// After sanitization:
req.body = { email: {} }  // Malicious operator stripped!
```

**Implementation** (from `server/index.js`):

```javascript
const mongoSanitize = require('express-mongo-sanitize');
app.use(mongoSanitize());  // Applied globally before any route handlers
```

### 3.5 Hiding Server Details - helmet

**helmet** is a collection of 15 Express middleware functions that set HTTP response headers to improve security. It hides server implementation details that attackers could exploit.

**Table 3.3: Key Headers Set by Helmet**

| Header | Purpose | Default Behavior |
|--------|---------|-----------------|
| `X-Powered-By` | Reveals server technology (e.g., "Express") | **Removed** by helmet |
| `Strict-Transport-Security` | Forces HTTPS connections | Enabled |
| `X-Content-Type-Options` | Prevents MIME-type sniffing | Set to `nosniff` |
| `X-Frame-Options` | Prevents clickjacking | Set to `SAMEORIGIN` |
| `X-XSS-Protection` | Enables browser XSS filter | Enabled |
| `Content-Security-Policy` | Controls resource loading | Configurable |

**Without Helmet:**
```
HTTP/1.1 200 OK
X-Powered-By: Express        ← Reveals technology stack!
Content-Type: application/json
```

**With Helmet:**
```
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=15552000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Content-Type: application/json
```

> **Note:** While `helmet` is listed as a recommended security package, it is not currently installed in this project. It can be added with `npm install helmet` and `app.use(helmet())`.

### 3.6 JWT Cookie-Based Authentication

This project uses **JSON Web Tokens (JWT)** stored in **httpOnly cookies** for session management, which is more secure than storing tokens in localStorage or sessionStorage.

**Table 3.4: Token Storage Comparison**

| Storage Method | XSS Vulnerable? | CSRF Vulnerable? | Used in This Project |
|----------------|-----------------|-------------------|---------------------|
| localStorage | Yes - JS can read it | No | No |
| sessionStorage | Yes - JS can read it | No | No |
| **httpOnly Cookie** | **No - JS cannot access it** | Mitigated with `sameSite` | **Yes** |

**JWT Flow in This Project:**

```
Login:
  Server generates token → jwt.sign({ userId }, secret, { expiresIn: "10d" })
  Server sets cookie → res.cookie("jwtToken", token, {
                          httpOnly: true,    // Not accessible via JavaScript
                          secure: true,      // Only sent over HTTPS (production)
                          sameSite: "lax"    // CSRF protection
                        })

Subsequent Requests:
  Browser automatically sends cookie → req.cookies.jwtToken
  Middleware verifies → jwt.verify(token, secret)
  Middleware attaches userId to request → req.userId = decoded.userId

Logout:
  Server clears cookie → res.clearCookie("jwtToken", { httpOnly, secure, sameSite })
```

---

## 4. Deployment Flow

### 4.1 Code Management with GitHub

The project follows standard Git-based version control practices.

**Recommended Git Workflow:**

```
┌─────────────────────────────────────────────────┐
│                  GitHub Repository                │
│                                                   │
│  main branch ──────────────────────────────────  │
│       │                                           │
│       ├── feature/auth ──── (auth features) ──►  │
│       │                                    merge  │
│       ├── feature/payment ── (Stripe) ────────►  │
│       │                                    merge  │
│       ├── feature/booking ── (booking) ───────►  │
│       │                                    merge  │
│       │                                           │
│  .gitignore ensures:                              │
│    - node_modules/ excluded                       │
│    - .env files excluded                          │
│    - No secrets in repository                     │
└─────────────────────────────────────────────────┘
```

**Project .gitignore Configuration:**

The project excludes sensitive and generated files:
- `node_modules/` - Dependencies (reinstalled via `npm install`)
- `.env` - Environment variables containing secrets
- Build outputs

### 4.2 Backend Deployment on Render

**Render** (https://render.com) is a cloud platform that simplifies deployment of web services, supporting automatic builds from Git repositories.

**Steps to Deploy Backend on Render:**

```
Step 1: Push code to GitHub
         │
Step 2: Create a new "Web Service" on Render
         │  - Connect GitHub repository
         │  - Root Directory: server/
         │  - Build Command: npm install
         │  - Start Command: node index.js
         │
Step 3: Configure Environment Variables
         │  - MONGO_DB_URL = mongodb+srv://... (Atlas connection string)
         │  - JWT_SECRET = (random secure string)
         │  - STRIPE_SECRET_KEY = sk_live_...
         │  - STRIPE_WEBHOOK_SECRET = whsec_...
         │  - CLIENT_URL = https://your-app.netlify.app
         │  - NODE_ENV = production
         │
Step 4: Deploy
         │  Render automatically builds and starts the server
         │  Provides a URL like: https://your-api.onrender.com
```

**Table 4.1: Render Configuration**

| Setting | Value |
|---------|-------|
| Environment | Node |
| Region | Oregon (US West) or Singapore (Asia) |
| Branch | main |
| Root Directory | `server` |
| Build Command | `npm install` |
| Start Command | `node index.js` |
| Plan | Free (with cold starts) or Starter ($7/mo) |

### 4.3 Frontend Deployment on Netlify

**Netlify** (https://www.netlify.com) is ideal for frontend deployment, offering automatic builds, CDN distribution, and custom domains.

**Steps to Deploy Frontend on Netlify:**

```
Step 1: Push code to GitHub
         │
Step 2: Create a new site on Netlify
         │  - Connect GitHub repository
         │  - Base Directory: client/
         │  - Build Command: npm run build
         │  - Publish Directory: client/dist
         │
Step 3: Configure Redirects (for React Router)
         │  Create client/public/_redirects with:
         │  /*  /index.html  200
         │  (This ensures client-side routing works)
         │
Step 4: Update API Base URL
         │  Change client API config from localhost
         │  to the Render backend URL
         │
Step 5: Deploy
         │  Netlify builds and serves via CDN
         │  Provides URL: https://your-app.netlify.app
```

### 4.4 Handling CORS Issues

**CORS (Cross-Origin Resource Sharing)** is a browser security mechanism that blocks requests from one origin to another unless explicitly allowed. When frontend (Netlify) and backend (Render) are on different domains, CORS must be configured.

**The Problem:**

```
Frontend: https://movie-app.netlify.app  ──► Backend: https://movie-api.onrender.com
                                              │
                              Browser blocks this cross-origin request
                              unless the server sends proper CORS headers
```

**Current Implementation** (from `server/index.js`):

```javascript
app.use(
  cors({
    origin: "http://localhost:5173",  // Must be updated for production!
    credentials: true,                // Allows cookies to be sent cross-origin
  })
);
```

**Production CORS Configuration:**

```javascript
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,  // Essential for cookie-based auth across domains
  })
);
```

**Table 4.2: CORS Headers Explained**

| Header | Value | Purpose |
|--------|-------|---------|
| `Access-Control-Allow-Origin` | `https://movie-app.netlify.app` | Specifies allowed origin |
| `Access-Control-Allow-Credentials` | `true` | Allows cookies in cross-origin requests |
| `Access-Control-Allow-Methods` | `GET, POST, PUT, DELETE` | Allowed HTTP methods |
| `Access-Control-Allow-Headers` | `Content-Type, Authorization` | Allowed request headers |

### 4.5 Environment Variables in Production

**Table 4.3: Environment Variables by Environment**

| Variable | Development | Production |
|----------|-------------|------------|
| `MONGO_DB_URL` | `mongodb://localhost:27017/movie-ticket-app` | `mongodb+srv://user:pass@cluster.mongodb.net/movie-ticket-app` |
| `JWT_SECRET` | Any string | Strong random string (32+ chars) |
| `STRIPE_SECRET_KEY` | `sk_test_xxx` | `sk_live_xxx` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_xxx` (from Stripe CLI) | `whsec_xxx` (from Stripe Dashboard) |
| `CLIENT_URL` | `http://localhost:5173` | `https://your-app.netlify.app` |
| `NODE_ENV` | `development` | `production` |

---

## 5. Technologies Used

### 5.1 MERN Stack Overview

MERN is an acronym for **MongoDB**, **Express.js**, **React.js**, and **Node.js** - four technologies that together provide a complete full-stack JavaScript framework for building modern web applications.

**MERN Architecture Diagram:**

```
┌──────────────────────────────────────────────────────────────────────┐
│                          CLIENT (Browser)                             │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │                    REACT.JS (Frontend)                          │  │
│  │                                                                  │  │
│  │  ┌──────────┐  ┌─────────────┐  ┌───────────┐  ┌────────────┐  │  │
│  │  │  React   │  │ React Router│  │  Redux    │  │  Ant Design│  │  │
│  │  │Components│  │   DOM v7    │  │  Toolkit  │  │     UI     │  │  │
│  │  │ (JSX)    │  │  (Routing)  │  │  (State)  │  │ (Styling)  │  │  │
│  │  └──────────┘  └─────────────┘  └───────────┘  └────────────┘  │  │
│  │                                                                  │  │
│  │  ┌──────────────────────────────────────────────────────────┐   │  │
│  │  │                 Axios (HTTP Client)                       │   │  │
│  │  │         Sends requests to Express API server             │   │  │
│  │  └──────────────────────────┬───────────────────────────────┘   │  │
│  └─────────────────────────────┼───────────────────────────────────┘  │
└────────────────────────────────┼─────────────────────────────────────┘
                                 │ HTTP/HTTPS (JSON)
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                          SERVER                                       │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │                    NODE.JS (Runtime)                             │  │
│  │                                                                  │  │
│  │  ┌─────────────────────────────────────────────────────────┐    │  │
│  │  │               EXPRESS.JS (Framework)                     │    │  │
│  │  │                                                          │    │  │
│  │  │  ┌────────────┐  ┌──────────────┐  ┌───────────────┐   │    │  │
│  │  │  │   Routes   │  │  Controllers │  │  Middlewares   │   │    │  │
│  │  │  │ user.route │  │ movie.ctrl   │  │ authMiddleware│   │    │  │
│  │  │  │ movie.route│  │              │  │ roleMiddleware│   │    │  │
│  │  │  │theatre.route│ │              │  │ rate-limiter  │   │    │  │
│  │  │  │ show.route │  │              │  │ mongo-sanitize│   │    │  │
│  │  │  │booking.route│ │              │  │               │   │    │  │
│  │  │  └────────────┘  └──────────────┘  └───────────────┘   │    │  │
│  │  │                                                          │    │  │
│  │  └──────────────────────────┬───────────────────────────────┘    │  │
│  └─────────────────────────────┼───────────────────────────────────┘  │
└────────────────────────────────┼─────────────────────────────────────┘
                                 │ Mongoose ODM
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                          DATABASE                                     │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │                    MONGODB (NoSQL Database)                     │  │
│  │                                                                  │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────┐  │  │
│  │  │  users   │ │  movies  │ │ theatres │ │  shows   │ │bookings│ │  │
│  │  │Collection│ │Collection│ │Collection│ │Collection│ │Collection│ │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────┘  │  │
│  │                                                                  │  │
│  └─────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

**Why MERN?**

The key advantage of the MERN stack is that it uses **JavaScript throughout the entire stack** - from the database query language (MongoDB uses JSON-like documents), to the server (Node.js + Express), to the client (React). This enables:

1. **Unified Language**: One language (JavaScript/TypeScript) for the entire application
2. **JSON Everywhere**: Data flows as JSON from database to browser without transformation
3. **Large Ecosystem**: npm provides the world's largest package registry
4. **Community**: Massive community support with extensive documentation

### 5.2 MongoDB

**MongoDB** is an open-source, document-oriented NoSQL database developed by MongoDB Inc. Instead of storing data in rows and columns (like SQL databases), MongoDB stores data as flexible JSON-like documents (BSON - Binary JSON).

**Key Characteristics:**

| Feature | Description |
|---------|-------------|
| **Document Model** | Data stored as BSON documents (JSON-like) |
| **Schema Flexible** | Collections don't enforce a rigid schema |
| **Horizontal Scaling** | Supports sharding for distributed data |
| **Rich Query Language** | Supports complex queries, aggregations, indexing |
| **Replication** | Built-in replica sets for high availability |

**How MongoDB is Used in This Project:**

Five collections with Mongoose schemas enforce structure:

```
users collection:
  { _id, name, email, password (hashed), role, createdAt, updatedAt }

movies collection:
  { _id, title, genre, duration, rating, description, posterPath, language, releaseDate }

theatres collection:
  { _id, name, address, email, phone, isActive, owner (→ users._id) }

shows collection:
  { _id, name, date, time, totalSeats, bookedSeats[], ticketPrice,
    movie (→ movies._id), theatre (→ theatres._id) }

bookings collection:
  { _id, show (→ shows._id), user (→ users._id), seats[], totalAmount,
    stripeSessionId, stripePaymentIntentId, status }
```

**Mongoose** serves as the ODM (Object Document Mapper) providing schema definition, validation, type casting, query building, and population (joining references).

**Real-World Applications of MongoDB:**
- **Netflix**: Stores billions of records for content metadata and user preferences [3]
- **Uber**: Uses MongoDB for geospatial queries and trip management [4]
- **eBay**: Handles product catalog and search suggestions [5]

### 5.3 Express.js

**Express.js** is a minimal, flexible Node.js web application framework that provides a robust set of features for building web and API servers. Created by TJ Holowaychuk in 2010, it is the de facto standard server framework for Node.js. This project uses **Express 5** (the latest major version).

**Key Features:**

| Feature | Description |
|---------|-------------|
| **Routing** | Declarative HTTP method and URL pattern matching |
| **Middleware** | Composable request/response processing pipeline |
| **Template Engines** | Support for Pug, EJS, Handlebars (not used here - API-only) |
| **Static Files** | Built-in static file serving |
| **Error Handling** | Centralized error handling middleware |

**How Express is Used in This Project:**

```
Request Flow Through Express Middleware Stack:

Incoming Request
      │
      ▼
┌─ Rate Limiter ─────┐  express-rate-limit (100 req / 15 min)
└─────────┬───────────┘
          ▼
┌─ Mongo Sanitize ───┐  express-mongo-sanitize (strip $ operators)
└─────────┬───────────┘
          ▼
┌─ JSON Body Parser ─┐  express.json() (parse JSON request body)
└─────────┬───────────┘
          ▼
┌─ CORS ─────────────┐  cors({ origin, credentials })
└─────────┬───────────┘
          ▼
┌─ Cookie Parser ────┐  cookie-parser (parse JWT cookies)
└─────────┬───────────┘
          ▼
┌─ Route Matching ───┐  /api/auth, /api/movie, /api/theatre, etc.
└─────────┬───────────┘
          ▼
┌─ Auth Middleware ───┐  isAuth → jwt.verify() → req.userId
└─────────┬───────────┘
          ▼
┌─ Role Middleware ───┐  requireAdmin / requirePartner / requireUser
└─────────┬───────────┘
          ▼
┌─ Route Handler ────┐  Business logic (controller)
└─────────┬───────────┘
          ▼
     Response (JSON)
```

**Real-World Applications of Express.js:**
- **IBM**: Uses Express in production microservices [6]
- **Accenture**: Enterprise API services built on Express
- **Myspace**: Rebuilt their platform using Express.js

### 5.4 React.js

**React.js** is an open-source JavaScript library for building user interfaces, developed and maintained by Meta (Facebook). This project uses **React 19** - the latest version with concurrent features and improved performance.

**Key Concepts Used in This Project:**

| Concept | Implementation |
|---------|---------------|
| **Functional Components** | All components use function syntax with hooks |
| **React Hooks** | `useState`, `useEffect`, `useSelector`, `useDispatch` |
| **Component Composition** | `ProtectedRoute` wraps `RoleBasedRoute` wraps page components |
| **Client-Side Routing** | React Router DOM v7 for SPA navigation |
| **State Management** | Redux Toolkit with `configureStore` and `createSlice` |
| **UI Library** | Ant Design for pre-built, accessible components |

**Component Architecture:**

```
<App>
  ├── <BrowserRouter>
  │    ├── <Route path="/">
  │    │    └── <Landing />
  │    │
  │    ├── <Route path="/login">
  │    │    └── <PublicRoute>          ← Redirects to /home if logged in
  │    │         └── <Login />
  │    │
  │    ├── <Route path="/home">
  │    │    └── <ProtectedRoute>       ← Redirects to /login if not authenticated
  │    │         └── <RoleBasedRoute allowedRoles={["user"]}>
  │    │              └── <Home />     ← Shows <MovieCard /> grid
  │    │
  │    ├── <Route path="/bookshow/:id">
  │    │    └── <ProtectedRoute>
  │    │         └── <RoleBasedRoute allowedRoles={["user"]}>
  │    │              └── <BookShow /> ← Seat map + Stripe payment
  │    │
  │    ├── <Route path="/admin">
  │    │    └── <ProtectedRoute>
  │    │         └── <RoleBasedRoute allowedRoles={["admin"]}>
  │    │              └── <Admin />    ← <MovieList />, <MovieForm />, <TheatreList />
  │    │
  │    └── <Route path="/partner">
  │         └── <ProtectedRoute>
  │              └── <RoleBasedRoute allowedRoles={["partner"]}>
  │                   └── <Partner /> ← <TheatreListPartner />, <TheatreForm />, <ShowModal />
```

**Redux State Management:**

```
Redux Store
  └── user slice
       ├── userData: { _id, name, email, role } | null
       ├── setUserData(action)    → updates userData
       └── clearUserData(action)  → sets userData to null
```

**Real-World Applications of React:**
- **Facebook / Instagram**: Built entirely with React [7]
- **Netflix**: Uses React for the TV interface
- **Airbnb**: Frontend built with React components
- **WhatsApp Web**: React-based single-page application

### 5.5 Node.js

**Node.js** is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 JavaScript engine. Created by Ryan Dahl in 2009, it enables running JavaScript outside the browser, making it ideal for server-side applications.

**Key Characteristics:**

| Feature | Description |
|---------|-------------|
| **Event-Driven** | Non-blocking I/O model for handling concurrent connections |
| **Single-Threaded** | Uses event loop instead of thread pool (with worker threads available) |
| **V8 Engine** | Same JavaScript engine as Chrome - compiles to machine code |
| **npm** | World's largest package registry (2M+ packages) |
| **Cross-Platform** | Runs on Windows, macOS, Linux |

**Node.js Event Loop (Relevant to This Project):**

```
   ┌───────────────────────────┐
┌─►│         timers             │  setTimeout, setInterval
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks      │  I/O callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       poll                 │  Incoming connections, data, etc.
│  │  (MongoDB queries,        │  ← Most of our Express handlers run here
│  │   Stripe API calls)       │
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       check                │  setImmediate callbacks
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     close callbacks        │  socket.on('close', ...)
│  └─────────────┬─────────────┘
└─────────────────┘
```

**Real-World Applications of Node.js:**
- **LinkedIn**: Migrated from Ruby to Node.js, reducing servers from 30 to 3 [8]
- **PayPal**: Node.js enabled them to build applications twice as fast with 33% fewer lines of code [9]
- **NASA**: Uses Node.js for spaceflight data systems
- **Walmart**: Handles 500 million page views on Black Friday with Node.js

### 5.6 Supporting Technologies

**Table 5.1: Supporting Technologies Used**

| Technology | Version | Category | Purpose in Project |
|------------|---------|----------|-------------------|
| **Vite** | 7.2.2 | Build Tool | Lightning-fast dev server and build tool for React, using ES modules and Rollup |
| **Redux Toolkit** | 2.11.0 | State Management | Centralized user authentication state across all React components |
| **React Router DOM** | 7.9.6 | Routing | Client-side routing with nested routes, URL params, and route guards |
| **Ant Design** | 6.0.0-alpha | UI Framework | Pre-built, accessible React components (Cards, Buttons, Forms, Tables, Modals) |
| **Axios** | 1.13.2 | HTTP Client | Promise-based HTTP client with interceptors, used for all API calls |
| **Moment.js** | 2.30.1 | Date Library | Date formatting and parsing for show dates |
| **Mongoose** | 8.19.2 | ODM | MongoDB object modeling with schema validation, populate, and middleware |
| **JWT (jsonwebtoken)** | 9.0.2 | Authentication | Token generation and verification for session management |
| **bcryptjs** | 3.0.2 | Security | Password hashing with salt for secure storage |
| **Stripe** | 20.0.0 | Payments | Server-side Stripe SDK for creating checkout sessions and handling webhooks |
| **cookie-parser** | 1.4.7 | Middleware | Parses cookies from incoming HTTP requests |
| **dotenv** | 17.2.3 | Configuration | Loads environment variables from `.env` file |
| **nodemon** | 3.1.10 | Development | Auto-restarts server on file changes during development |

### 5.7 Real-World Applications

The technologies and patterns used in this movie ticket booking application are directly applicable to building a variety of real-world systems:

**Table 5.2: Real-World Application Mapping**

| Application Domain | Similar Features | Technologies Applied |
|--------------------|-----------------|--------------------|
| **E-Commerce** (Amazon, Flipkart) | Product catalog, cart, payment, order history | MongoDB, Stripe, JWT auth, role-based access |
| **Event Booking** (BookMyShow, Eventbrite) | Seat selection, real-time availability, payment | Seat map UI, Stripe checkout, webhook confirmation |
| **Food Delivery** (Swiggy, Zomato) | Restaurant management, order processing, payment | Partner (restaurant) role, admin approval, Stripe |
| **Hotel Booking** (MakeMyTrip, Booking.com) | Room availability, date-based booking, payment | Date-based filtering, seat (room) availability, Stripe |
| **SaaS Platforms** (multi-tenant) | Admin panel, user management, subscription billing | Role-based middleware, JWT auth, Stripe subscriptions |
| **Healthcare** (Practo) | Doctor/clinic registration, appointment booking | Partner (doctor) role, show (slot) management, user booking |

---

## 6. Conclusion

### 6.1 Key Takeaways

This project provided hands-on experience with the following key concepts and technologies:

1. **Full-Stack JavaScript Development**: Building both the frontend and backend using JavaScript demonstrates the power and versatility of the MERN stack. A single language across the entire stack reduces context switching and improves developer productivity.

2. **RESTful API Design**: Designing and implementing a RESTful API with clear resource endpoints (`/api/movie`, `/api/theatre`, `/api/shows`, `/api/booking`), proper HTTP methods (GET, POST, PUT, DELETE), and consistent response formats teaches the fundamentals of web API architecture.

3. **Authentication and Authorization**: Implementing JWT-based authentication with httpOnly cookies, bcrypt password hashing, and role-based access control (Admin, Partner, User) provides a deep understanding of web security fundamentals. The multi-layered middleware approach (`isAuth` → `requireRole`) demonstrates the middleware pattern central to Express.

4. **Payment Gateway Integration**: Integrating Stripe Checkout with webhooks teaches the critical concepts of asynchronous payment processing, PCI DSS compliance, webhook signature verification, and handling edge cases (failed payments, double-booking prevention, pending booking reconciliation).

5. **MVC Architecture**: Organizing code into Models (Mongoose schemas), Views (React components), and Controllers (route handlers) with middleware separation demonstrates a maintainable, scalable application structure.

6. **State Management**: Using Redux Toolkit for global state management in React, combined with React Router for client-side routing and protected routes, illustrates the patterns used in production React applications.

7. **Security Best Practices**: Implementing multiple layers of security (bcrypt, rate limiting, NoSQL injection prevention, httpOnly cookies, CORS configuration, webhook signature verification) demonstrates defense-in-depth security principles.

### 6.2 Practical Applications

The skills and technologies learned through this project have direct real-world significance:

- **MongoDB + Mongoose**: The document model and ODM patterns are used by companies like Forbes, Uber, and Lyft for handling flexible, high-throughput data. Understanding Mongoose schemas, population (references), and query optimization is essential for any MERN developer.

- **Express.js Middleware Pattern**: The composable middleware architecture is the foundation of most Node.js web servers. The `isAuth` → `requireRole` → `routeHandler` pipeline pattern is used across the industry for API security.

- **React Component Architecture**: The pattern of `ProtectedRoute` → `RoleBasedRoute` → `PageComponent` is directly applicable to any multi-role SPA. React's component model, hooks, and ecosystem are used by Meta, Netflix, Airbnb, and millions of other applications.

- **Stripe Integration**: Online payment processing is a core requirement for any e-commerce application. Understanding the checkout flow, webhook verification, and PCI compliance principles prepares developers for building any payment-enabled application.

- **Deployment on Cloud Platforms**: Experience with Render and Netlify deployment, environment variable management, and CORS configuration provides the DevOps knowledge needed to take any application from development to production.

### 6.3 Limitations and Suggestions for Improvement

**Table 6.1: Current Limitations and Suggested Improvements**

| # | Limitation | Impact | Suggested Improvement |
|---|-----------|--------|----------------------|
| 1 | **No real-time seat updates** | Two users could select the same seat simultaneously; conflict detected only at payment time | Implement **WebSocket** (Socket.io) for real-time seat locking and broadcasting seat changes to all connected clients |
| 2 | **No email notifications** | Users have no email confirmation of their bookings; no ticket delivery | Integrate **Nodemailer** with an SMTP service (SendGrid, AWS SES) to send booking confirmations and e-tickets |
| 3 | **No password reset** | Users who forget their password cannot recover their account | Implement a "Forgot Password" flow with email-based reset tokens and expiry |
| 4 | **No search/filter functionality** | Users must scroll through all movies to find one they want | Add search by title, filter by genre/language/date, and sorting options |
| 5 | **No input validation middleware** | Server relies on Mongoose validation only; malformed requests reach the database layer | Add **express-validator** or **Joi** for request body validation at the middleware level |
| 6 | **No automated testing** | No unit tests, integration tests, or end-to-end tests | Add **Jest** for unit/integration testing and **Cypress** for E2E testing |
| 7 | **Hardcoded configuration** | CORS origin and API base URL are hardcoded for localhost | Use environment variables consistently across both client and server |
| 8 | **No centralized error handling** | Errors are caught individually in each route handler | Add a global Express error-handling middleware for consistent error responses |
| 9 | **No logging system** | Only `console.log` statements for debugging | Integrate **Winston** or **Pino** for structured, leveled logging with file/cloud transport |
| 10 | **No image upload** | Movie posters require an external URL; no upload functionality | Integrate **Cloudinary** or **AWS S3** for image upload and storage |
| 11 | **MongoDB Atlas cost** | Free tier limited to 512MB storage and shared clusters | For production, Atlas M10+ clusters start at ~$57/month; alternatives include self-hosted MongoDB on AWS EC2 |
| 12 | **Stripe transaction fees** | 2% + GST per transaction for Indian cards | Consider Razorpay (2% flat) for lower fees in India, or negotiate volume discounts |
| 13 | **Helmet not installed** | Server response headers expose technology details | Install `helmet` package and add `app.use(helmet())` for header security |
| 14 | **No API documentation** | No Swagger/OpenAPI docs for the API | Add **swagger-jsdoc** and **swagger-ui-express** for interactive API documentation |
| 15 | **No CI/CD pipeline** | Manual deployment process | Add **GitHub Actions** for automated testing, linting, and deployment on push |

---

## 7. References

[1] Razorpay. "Build Integration - Node.js Payment Gateway." Razorpay Documentation. https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/

[2] Razorpay. "Can I integrate Razorpay Checkout with ReactJS?" Razorpay FAQ. https://razorpay.com/docs/payments/server-integration/nodejs/faqs/#3-can-i-integrate-razorpay-checkout-with-reactjs

[3] MongoDB. "How Netflix Uses MongoDB." MongoDB Case Studies. https://www.mongodb.com/solutions/customer-case-studies/netflix

[4] MongoDB. "How Uber Uses MongoDB." MongoDB Engineering Blog. https://www.mongodb.com/solutions/customer-case-studies/uber

[5] MongoDB. "eBay Case Study." MongoDB Case Studies. https://www.mongodb.com/solutions/customer-case-studies/ebay

[6] Express.js. "Express - Node.js Web Application Framework." Official Documentation. https://expressjs.com/

[7] React. "React - A JavaScript library for building user interfaces." Official Documentation. https://react.dev/

[8] Node.js Foundation. "LinkedIn's Mobile Engineering Team Uses Node.js." Node.js Case Studies. https://nodejs.org/en/learn/getting-started/introduction-to-nodejs

[9] PayPal Engineering. "Node.js at PayPal." PayPal Engineering Blog. https://medium.com/paypal-tech/node-js-at-paypal-4e2d1d08ce4f

[10] Stripe. "Stripe Checkout Documentation." Stripe Docs. https://docs.stripe.com/payments/checkout

[11] Stripe. "Webhook Signatures." Stripe Docs. https://docs.stripe.com/webhooks/signatures

[12] OWASP. "Password Storage Cheat Sheet." OWASP Foundation. https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

[13] PCI Security Standards Council. "PCI DSS Quick Reference Guide." PCI SSC. https://www.pcisecuritystandards.org/

---

*This project report was prepared as part of the Full Stack LLD & Projects: MERN Stack course (Days 127-139).*
