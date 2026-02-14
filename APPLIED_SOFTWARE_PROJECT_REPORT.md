# Applied Software Project Report

---

**Movie Ticket Booking Application**

**A Full-Stack Web Application using the MERN Stack**

---

By

**Abhinav Sanjay Swami**

A Master's Project Report submitted to Scaler Neovarsity - Woolf in partial fulfillment of the requirements for the degree of Master of Science in Computer Science

**February 2026**

Scaler Mentee Email ID: swami.abhinav28@gmail.com
Thesis Supervisor: Naman Bhalla
Date of Submission: 28 February 2026

---

## Certification

I confirm that I have overseen / reviewed this applied project and, in my judgment, it adheres to the appropriate standards of academic presentation. I believe it satisfactorily meets the criteria, in terms of both quality and breadth, to serve as an applied project report for the attainment of Master of Science in Computer Science degree. This applied project report has been submitted to Woolf and is deemed sufficient to fulfill the prerequisites for the Master of Science in Computer Science degree.

Naman Bhalla
…………………
Project Guide / Supervisor

---

## Declaration

I confirm that this project report, submitted to fulfill the requirements for the Master of Science in Computer Science degree, completed by me from 14 November 2025 to 28 February 2026, is the result of my own individual endeavor. The Project has been made on my own under the guidance of my supervisor with proper acknowledgement and without plagiarism. Any contributions from external sources or individuals, including the use of AI tools, are appropriately acknowledged through citation. By making this declaration, I acknowledge that any violation of this statement constitutes academic misconduct. I understand that such misconduct may lead to expulsion from the program and/or disqualification from receiving the degree.

Abhinav Sanjay Swami

Signature                                                                     Date: 28 February 2026

---

## Acknowledgment

I would like to express my heartfelt gratitude to my family for their unwavering support, patience, and encouragement throughout my academic journey. Their belief in me gave me the strength and motivation to stay committed and overcome every challenge along the way.

I am deeply thankful to the Scaler instructors and mentors for their exceptional guidance, industry insights, and constant encouragement. Their structured approach to learning and dedication to student success played a crucial role in enhancing my technical skills and shaping my problem-solving mindset.

I also extend my sincere appreciation to my peers and everyone who supported, inspired, and motivated me during this program. The collaborative learning environment and shared experiences made this journey both enriching and memorable.

Completing this program and earning my Master's degree has been a transformative experience, and I am truly grateful to all who contributed to this achievement.

---

## Table of Contents

- List of Tables
- List of Figures
- 1\. Abstract
- 2\. Project Description
  - 2.1 Project Overview
  - 2.2 Objectives
  - 2.3 Relevance and Motivation
  - 2.4 System Architecture
  - 2.5 Project Structure
  - 2.6 Data Model Design
- 3\. Requirement Gathering
  - 3.1 Functional Requirements
  - 3.2 Non-Functional Requirements
  - 3.3 Users and Use Cases
  - 3.4 Use Case Diagram
  - 3.5 Feature Set
- 4\. Payments Integration
  - 4.1 How Payment Gateways Work
  - 4.2 Payment Flow in This Application
  - 4.3 Security and Standards — PCI DSS
  - 4.4 Razorpay Payment Verification — HMAC SHA256
  - 4.5 Razorpay vs Stripe — Why Razorpay
- 5\. Security
  - 5.1 Password Hashing with bcrypt
  - 5.2 Salt and Encryption
  - 5.3 API Rate Limiting — express-rate-limit
  - 5.4 NoSQL Injection Prevention — Custom Sanitization Middleware
  - 5.5 Hiding Server Details — helmet
  - 5.6 JWT Cookie-Based Authentication
  - 5.7 Role-Based Access Control (RBAC)
  - 5.8 Security Summary
- 6\. Development Setup and Deployment
  - 6.1 Code Management with GitHub
  - 6.2 One-Command Setup with start.sh
  - 6.3 Database Seeding
  - 6.4 Handling CORS in Development
  - 6.5 Environment Variables
  - 6.6 Local Development Architecture Diagram
- 7\. Technologies Used
  - 7.1 MERN Stack Overview
  - 7.2 MongoDB
  - 7.3 Express.js
  - 7.4 React.js
  - 7.5 Node.js
  - 7.6 Supporting Technologies
  - 7.7 Real-World Applications of MERN
- 8\. Conclusion
  - 8.1 Key Takeaways
  - 8.2 Practical Applications
  - 8.3 Limitations and Suggestions for Improvement
- References

---

## List of Tables

| Table No. | Title | Section |
|-----------|-------|---------|
| Table 2.01 | MongoDB Collections and Schemas | 2.6 |
| Table 3.01 | Functional Requirements | 3.1 |
| Table 3.02 | Non-Functional Requirements | 3.2 |
| Table 3.03 | User Roles and Descriptions | 3.3 |
| Table 3.04 | Backend API Features | 3.5 |
| Table 3.05 | Frontend Page Features | 3.5 |
| Table 4.01 | PCI DSS Compliance Levels | 4.3 |
| Table 4.02 | PCI DSS Requirements Mapping | 4.3 |
| Table 4.03 | Razorpay vs Stripe Comparison | 4.5 |
| Table 5.01 | Hashing Methods Comparison | 5.1 |
| Table 5.02 | Salt Impact on Security | 5.2 |
| Table 5.03 | Encryption vs Hashing | 5.2 |
| Table 5.04 | Rate Limiting Configuration | 5.3 |
| Table 5.05 | Key Headers Set by Helmet | 5.5 |
| Table 5.06 | Token Storage Comparison | 5.6 |
| Table 6.01 | start.sh Script Capabilities | 6.2 |
| Table 6.02 | Seeded Default Users | 6.3 |
| Table 6.03 | CORS Configuration for Development | 6.4 |
| Table 6.04 | Environment Variables | 6.5 |
| Table 7.01 | MongoDB Key Characteristics | 7.2 |
| Table 7.02 | Express.js Key Features | 7.3 |
| Table 7.03 | React.js Key Concepts Used | 7.4 |
| Table 7.04 | Node.js Key Characteristics | 7.5 |
| Table 7.05 | Supporting Technologies Used | 7.6 |
| Table 7.06 | Real-World Application Mapping | 7.7 |
| Table 8.01 | Limitations and Suggested Improvements | 8.3 |

---

## List of Figures

| Figure No. | Title | Section |
|------------|-------|---------|
| Figure 2.01 | MERN Stack Three-Tier Architecture | 2.4 |
| Figure 2.02 | Project Directory Structure | 2.5 |
| Figure 2.03 | Entity-Relationship Diagram | 2.6 |
| Figure 3.01 | Use Case Diagram | 3.4 |
| Figure 4.01 | Payment Gateway Architecture | 4.1 |
| Figure 4.02 | Razorpay Payment Flow | 4.2 |
| Figure 4.03 | HMAC SHA256 Signature Verification Flow | 4.4 |
| Figure 5.01 | bcrypt Hashing Process | 5.1 |
| Figure 5.02 | JWT Authentication Flow | 5.6 |
| Figure 5.03 | Role-Based Middleware Pipeline | 5.7 |
| Figure 6.01 | start.sh Execution Flow | 6.2 |
| Figure 6.02 | Local Development Architecture | 6.6 |
| Figure 7.01 | Express.js Middleware Stack Flow | 7.3 |
| Figure 7.02 | React Component Tree Architecture | 7.4 |

---

## 1. Abstract

The Movie Ticket Booking Application is a full-stack web application developed using the MERN stack — MongoDB, Express.js, React.js, and Node.js — that enables users to browse movies, select theatres and showtimes, choose seats interactively, and complete secure online payments through the Razorpay payment gateway. The application addresses the growing demand for digital ticketing solutions in the entertainment industry, where manual and semi-digital booking processes are being replaced by end-to-end online platforms.

The primary objective of this project was to design and implement a production-grade, role-based web application that demonstrates core full-stack development principles including RESTful API design, database modeling with MongoDB and Mongoose, authentication and authorization using JSON Web Tokens (JWT), and secure payment processing with PCI DSS compliance. The system supports three distinct user roles — End Users who browse and book tickets, Theatre Partners who register venues and manage shows, and Administrators who oversee the platform including movie catalog management and theatre approvals.

The application was developed following the Model-View-Controller (MVC) architectural pattern with clear separation of concerns across five Mongoose models, five RESTful route modules, dedicated controller functions, and two middleware layers for authentication and role-based access control. The frontend was built using React 19 with Redux Toolkit for centralized state management, React Router DOM v7 for client-side navigation, and Ant Design as the UI component library.

Security was a central focus of the project. Multiple layers of protection were implemented including bcrypt password hashing with unique salts, httpOnly cookie-based JWT sessions, API rate limiting via express-rate-limit, NoSQL injection prevention through a custom sanitization middleware (replacing express-mongo-sanitize for Express 5 compatibility), and Razorpay's client-side checkout modal to ensure card data never touches the application server.

The project demonstrates that the MERN stack, combined with modern security practices and streamlined local development tooling, is capable of powering real-world booking platforms similar to BookMyShow, Eventbrite, and Fandango. The skills and patterns applied — role-based access control, payment gateway integration, HMAC signature verification, and environment-based configuration — are directly transferable to e-commerce, healthcare, hospitality, and SaaS applications across the software industry.

---

## 2. Project Description

### 2.1 Project Overview

The Movie Ticket Booking Application is a web-based platform that digitizes the entire movie ticket purchasing process — from browsing available films to completing a secure online payment and receiving a booking confirmation. Built as a three-tier application using the MERN stack (MongoDB, Express.js, React.js, Node.js), the system provides distinct interfaces for three categories of users: end customers who book tickets, theatre partners who manage venues and shows, and platform administrators who oversee the movie catalog and theatre approvals.

The application was developed over a period of approximately four months (November 2025 — February 2026) as part of the Full Stack LLD & Projects module of the Master of Science in Computer Science program at Scaler Neovarsity. The development followed an incremental approach, starting with foundational backend setup (Node.js, Express, MongoDB), progressing through authentication and authorization, then building out the movie and theatre management systems, and culminating with payment integration and the booking workflow.

The source code for this project is hosted on GitHub at: https://github.com/AbhinavSwami28/movie-ticket-booking-app

### 2.2 Objectives

The primary objectives of this applied software project were:

1. **Design a scalable full-stack web application** using the MERN stack that follows industry-standard architectural patterns such as MVC (Model-View-Controller) and RESTful API design.

2. **Implement robust authentication and authorization** using JSON Web Tokens (JWT) with httpOnly cookie storage, bcrypt password hashing, and a flexible role-based access control system supporting multiple user types.

3. **Integrate a production-grade payment gateway** (Razorpay) with server-side order creation, client-side checkout modal, HMAC SHA256 signature verification, and PCI DSS compliance through Razorpay's checkout interface where card data never touches the application server.

4. **Apply defense-in-depth security practices** including API rate limiting, NoSQL injection prevention, secure cookie configuration, and input sanitization to protect against common web application vulnerabilities.

5. **Provide a streamlined development setup** with a single `start.sh` script that handles all prerequisites (Node.js, MongoDB, dependencies, environment variables, database seeding) and launches both the backend and frontend servers, enabling one-command project startup.

6. **Build an intuitive user interface** using React.js with Redux Toolkit for state management, React Router for client-side navigation, and Ant Design for accessible, responsive UI components.

### 2.3 Relevance and Motivation

The global online event ticketing market was valued at approximately USD 68.27 billion in 2023 and is projected to reach USD 133.75 billion by 2032, growing at a compound annual growth rate (CAGR) of 7.8% [14]. In India specifically, the digital entertainment and ticketing ecosystem has seen explosive growth driven by increasing smartphone penetration, digital payment adoption (UPI), and consumer preference for convenience.

Platforms like BookMyShow (India), Fandango (USA), and Vue Cinemas (UK) have demonstrated that online movie ticket booking is not merely a convenience but a necessity in modern entertainment commerce. These platforms handle millions of concurrent users, complex seat allocation algorithms, real-time payment processing, and multi-role content management — all challenges that this project addresses at a foundational level.

Building this application provided practical, hands-on exposure to the exact technology stack and architectural patterns used by such platforms, making it directly relevant to careers in full-stack web development, fintech, and platform engineering.

### 2.4 System Architecture

The application follows a standard three-tier client-server architecture with clear separation between the presentation layer (React frontend), business logic layer (Express.js backend), and data layer (MongoDB database).

**Figure 2.01: MERN Stack Three-Tier Architecture**

```
  ┌──────────────────────────────────────────────────────────┐
  │                PRESENTATION TIER                          │
  │                                                           │
  │    React 19 + Redux Toolkit + React Router DOM v7         │
  │    Ant Design UI Components + Axios HTTP Client           │
  │    Vite 7 Build Tool                                      │
  │                                                           │
  └──────────────────────────┬────────────────────────────────┘
                             │ REST API (JSON over HTTP)
  ┌──────────────────────────┼────────────────────────────────┐
  │                BUSINESS LOGIC TIER                        │
  │                                                           │
  │    Node.js v22 + Express.js v5                            │
  │    JWT Authentication + bcrypt Password Hashing           │
  │    Razorpay SDK + HMAC SHA256 Signature Verification      │
  │                                                           │
  └──────────────────────────┬────────────────────────────────┘
                             │ Mongoose ODM Queries
  ┌──────────────────────────┼────────────────────────────────┐
  │                DATA TIER                                   │
  │                                                           │
  │    MongoDB (Local via Homebrew) + Mongoose ODM v8          │
  │                                                           │
  └───────────────────────────────────────────────────────────┘
```

*Figure 2.01: The MERN stack maps cleanly to a three-tier architecture. The Presentation Tier handles UI rendering and client-side routing, the Business Logic Tier processes HTTP requests with security middleware and payment integration, and the Data Tier persists application data in MongoDB document collections with Mongoose schema validation. Communication between tiers uses REST APIs (JSON over HTTP) and Mongoose ODM queries.*

### 2.5 Project Structure

The codebase is organized into two main directories — `client` for the React frontend and `server` for the Express.js backend — each with their own dependency management via `package.json`.

**Figure 2.02: Project Directory Structure**

```
movie-ticket-app/
├── README.md                          # Project documentation
├── .gitignore                         # Git ignore rules
├── start.sh                           # One-command setup & launch script
│
├── client/                            # React Frontend (Vite)
│   ├── package.json                   # Frontend dependencies
│   ├── vite.config.js                 # Vite build configuration
│   ├── index.html                     # HTML entry point
│   └── src/
│       ├── main.jsx                   # React DOM render entry
│       ├── App.jsx                    # Root component with routes
│       ├── App.css                    # Global styles
│       ├── index.css                  # Base styles
│       │
│       ├── backend/                   # API service functions
│       │   ├── config.js              # Axios base configuration
│       │   ├── auth.js                # Auth API calls
│       │   ├── movie.js               # Movie API calls
│       │   ├── theatre.js             # Theatre API calls
│       │   ├── show.js                # Show API calls
│       │   └── booking.js             # Booking API calls
│       │
│       ├── components/                # Reusable UI components
│       │   ├── Navbar.jsx             # Navigation bar
│       │   ├── MovieCard.jsx          # Movie display card
│       │   ├── ProtectedRoute.jsx     # Auth guard wrapper
│       │   ├── PublicRoute.jsx        # Guest-only wrapper
│       │   └── RoleBasedRoute.jsx     # Role check wrapper
│       │
│       ├── pages/                     # Page-level components
│       │   ├── Landing.jsx, Login.jsx, Register.jsx
│       │   ├── Home.jsx, SingleMovie.jsx, Bookshow.jsx
│       │   ├── PaymentSuccess.jsx, User/MyBooking.jsx
│       │   ├── Admin/ (MovieList, Movieform, TheatreList)
│       │   └── Partner/ (TheatreListPartner, TheatreForm, showModal)
│       │
│       └── redux/                     # State management (store.js, userSlice.js)
│
└── server/                            # Express.js Backend
    ├── package.json                   # Backend dependencies
    ├── index.js                       # Server entry point
    ├── dbConfig.js                    # MongoDB connection
    ├── .env.example                   # Environment variable template
    ├── seed.js                        # Database seeding script
    ├── models/                        # Mongoose schemas (User, Movie, Theatre, Show, Booking)
    ├── routes/                        # API routes (user, movie, theatre, show, booking)
    ├── controllers/                   # Route handlers (movie.controllers.js)
    └── middlewares/                    # Custom middleware (auth, role, sanitize)
```

*Figure 2.02: The project follows a modular directory structure with clear separation between frontend and backend, and further separation within each tier into models, routes, controllers, middleware, pages, and components.*

### 2.6 Data Model Design

The application uses five MongoDB collections, connected through Mongoose references (ObjectId foreign keys) to support relational queries via Mongoose's `populate()` method.

**Figure 2.03: Entity-Relationship Diagram**

```
┌──────────────┐          ┌──────────────────┐          ┌──────────────┐
│    USERS     │          │     THEATRES     │          │    MOVIES    │
├──────────────┤          ├──────────────────┤          ├──────────────┤
│ _id (PK)     │──────┐   │ _id (PK)         │    ┌─────│ _id (PK)     │
│ name         │      │   │ name             │    │     │ title        │
│ email (uniq) │      └──►│ address          │    │     │ genre        │
│ password     │   owner  │ email            │    │     │ duration     │
│ role (enum)  │          │ phone            │    │     │ rating       │
│ createdAt    │          │ isActive (bool)  │    │     │ description  │
│ updatedAt    │          │ owner (FK→Users) │    │     │ posterPath   │
└──────────────┘          │ createdAt        │    │     │ language     │
       │                  │ updatedAt        │    │     │ releaseDate  │
       │                  └────────┬─────────┘    │     │ createdAt    │
       │                           │              │     │ updatedAt    │
       │                           │              │     └──────────────┘
       │                           │              │
       │                  ┌────────▼──────────┐   │
       │                  │      SHOWS        │   │
       │                  ├───────────────────┤   │
       │                  │ _id (PK)          │   │
       │                  │ name              │   │
       │                  │ date              │   │
       │                  │ time              │   │
       │                  │ totalSeats        │   │
       │                  │ bookedSeats []    │   │
       │                  │ ticketPrice       │   │
       │                  │ movie (FK→Movies) │◄──┘
       │                  │ theatre (FK→Theatres)
       │                  │ createdAt         │
       │                  │ updatedAt         │
       │                  └────────┬──────────┘
       │                           │
       │                  ┌────────▼──────────┐
       │                  │     BOOKINGS      │
       │                  ├───────────────────┤
       └─────────────────►│ _id (PK)          │
              user        │ show (FK→Shows)   │
                          │ user (FK→Users)   │
                          │ seats [Number]    │
                          │ totalAmount       │
                          │ razorpayOrderId   │
                          │ razorpayPaymentId │
                          │ status (enum)     │
                          │ createdAt         │
                          │ updatedAt         │
                          └───────────────────┘
```

*Figure 2.03: Entity-Relationship diagram showing the five MongoDB collections and their referential relationships. Arrows indicate foreign key references using Mongoose ObjectId.*

**Table 2.01: MongoDB Collections and Schemas**

| Collection | Fields | References | Purpose |
|------------|--------|------------|---------|
| **users** | _id, name, email (unique), password (hashed), role (admin/user/partner), timestamps | None | Stores user accounts with role-based classification |
| **movies** | _id, title, genre, duration, rating, description, posterPath, language, releaseDate, timestamps | None | Movie catalog managed by admins |
| **theatres** | _id, name, address, email, phone, isActive (default: false), owner, timestamps | owner → users._id | Theatre venues registered by partners, approved by admins |
| **shows** | _id, name, date, time, totalSeats, bookedSeats[], ticketPrice, movie, theatre, timestamps | movie → movies._id, theatre → theatres._id | Individual screenings linking a movie to a theatre with scheduling |
| **bookings** | _id, show, user, seats[], totalAmount, razorpayOrderId, razorpayPaymentId, status (pending/completed/failed), timestamps | show → shows._id, user → users._id | Booking records created during order creation, updated upon payment verification |

The `bookedSeats` array in the Shows collection is the critical field for seat availability. When a booking is confirmed (via Razorpay payment signature verification), the selected seat numbers are appended to this array. Before confirming, the system checks for conflicts — if any selected seats already exist in `bookedSeats`, the booking is marked as "failed" to prevent double-booking.

---

## 3. Requirement Gathering

### 3.1 Functional Requirements

Functional requirements describe the specific behaviors, features, and functions that the application must provide to its users. These requirements were gathered through analysis of existing movie booking platforms (BookMyShow, Fandango) and the course curriculum objectives.

**Table 3.01: Functional Requirements**

| Req. ID | Requirement | Description | Priority |
|---------|-------------|-------------|----------|
| FR-01 | User Registration | Users must be able to register with name, email, password, and role selection (user or partner). Admin registration must be blocked through the API to prevent privilege escalation. | High |
| FR-02 | User Login | Registered users must be able to authenticate using email and password. Upon successful authentication, a JWT token must be issued and stored in an httpOnly cookie. | High |
| FR-03 | User Logout | Authenticated users must be able to securely log out. The system must clear the JWT cookie from the browser with proper security flags. | High |
| FR-04 | Role-Based Access Control | The system must enforce three distinct roles — Admin, Partner, and User — each with separate permissions. Unauthorized access to restricted endpoints must return HTTP 403. | High |
| FR-05 | Browse Movies | Users must be able to view all available movies with details including title, genre, duration, rating, language, and release date. | High |
| FR-06 | View Movie Details | Users must be able to view detailed information about a specific movie, including which theatres are currently showing it and on which dates. | High |
| FR-07 | Movie Management | Admins must be able to add new movies, update existing movie information, and delete movies from the catalog. | High |
| FR-08 | Theatre Registration | Partners must be able to register their theatres with name, address, email, and phone number. New theatres must default to inactive status pending admin approval. | High |
| FR-09 | Theatre Approval | Admins must be able to approve or reject partner-submitted theatres by toggling the `isActive` flag. Only active theatres should appear in user-facing show listings. | High |
| FR-10 | Show Management | Partners must be able to create, update, and delete shows for their own theatres, specifying the movie, date, time, total seats, and ticket price. | High |
| FR-11 | Theatre and Show Browsing | Users must be able to view all theatres showing a specific movie on a given date, grouped by theatre with shows listed under each. | High |
| FR-12 | Seat Selection | Users must be able to view a visual seat map displaying available, booked, and selected seats. Multiple seats must be selectable in a single transaction. | High |
| FR-13 | Payment Processing | Users must be able to pay for selected seats via the Razorpay payment gateway. Payment details must be entered in Razorpay's client-side checkout modal, which opens on the same page without redirecting the user. | High |
| FR-14 | Booking Confirmation | After successful payment, the system must confirm the booking, update seat availability in the database, and display a success page to the user. | High |
| FR-15 | Booking History | Users must be able to view their past bookings with complete details including show information, movie title, theatre name, seat numbers, and payment amount. | Medium |
| FR-16 | Payment Signature Verification | The system must verify Razorpay payment signatures using HMAC SHA256 to confirm that payments are genuine and have not been tampered with, ensuring no bookings are confirmed without valid payment. | High |

### 3.2 Non-Functional Requirements

Non-functional requirements define the quality attributes, constraints, and system properties that govern how the system performs its functions. These requirements address performance, security, usability, and maintainability.

**Table 3.02: Non-Functional Requirements**

| Req. ID | Requirement | Description | Metric / Constraint |
|---------|-------------|-------------|---------------------|
| NFR-01 | Performance | API responses should be fast and efficient for standard CRUD operations. | Response time < 500ms for standard API calls |
| NFR-02 | Security — Password | User passwords must never be stored in plaintext. A one-way hashing algorithm with unique salts must be used. | bcrypt hashing with salt rounds of 10 (1,024 iterations) |
| NFR-03 | Security — Authentication | User sessions must be managed securely, preventing token theft via XSS attacks. | JWT tokens stored in httpOnly cookies with 10-day expiry |
| NFR-04 | Security — Rate Limiting | APIs must be protected against brute-force login attacks and DDoS attempts. | 100 requests per IP per 15-minute window |
| NFR-05 | Security — Injection | The system must guard against NoSQL injection attacks where MongoDB operators are injected through user input. | Custom sanitization middleware applied globally on req.body and req.params |
| NFR-06 | Security — Payment | Credit/debit card data must never touch the application server. All payment data must be handled by a PCI DSS compliant third party. | Razorpay client-side checkout modal (PCI DSS SAQ A compliant) |
| NFR-07 | Scalability | The system architecture should support horizontal scaling without requiring session affinity. | Stateless API design with JWT; MongoDB supports sharding |
| NFR-08 | Ease of Setup | The application should be runnable with a single command on any macOS machine with minimal prerequisites. | One-command `start.sh` script handles all setup and launches both servers |
| NFR-09 | Usability | The user interface must be intuitive, responsive, and accessible. | Ant Design component library with responsive layouts |
| NFR-10 | Maintainability | The codebase must follow a clear architectural pattern with separation of concerns for easy maintenance and extension. | MVC architecture: Models, Routes/Controllers, Middlewares, Components |
| NFR-11 | Data Integrity | Bookings must be atomic — no double-booking of seats should be possible even under concurrent requests. | Seat conflict detection before confirming bookings; HMAC signature verification ensures payment authenticity |
| NFR-12 | Cross-Origin Support | The frontend and backend must communicate across different ports during development without browser security restrictions blocking requests. | CORS configured with credentials support and explicit origin allowlisting |

### 3.3 Users and Use Cases

The system defines three distinct user roles, each with specific responsibilities, access levels, and dedicated dashboard interfaces.

**Table 3.03: User Roles and Descriptions**

| Role | Description | Registration Method | Dashboard Route | Key Capabilities |
|------|-------------|---------------------|-----------------|-----------------|
| **User** (End Customer) | The primary consumer of the platform. Browses movies, books tickets, makes payments, and views booking history. | Self-registration via `/register` (default role) | `/home` | Browse movies, view shows, select seats, pay via Razorpay, view bookings |
| **Partner** (Theatre Owner) | A business entity that owns or manages one or more theatres. Registers venues, creates and manages shows. | Self-registration via `/register` (selects "partner" role) | `/partner` | Add/edit/delete theatres, create/edit/delete shows, view own theatre shows |
| **Admin** (System Administrator) | The platform operator who manages the entire system. Controls the movie catalog and approves/rejects theatre registrations. | Manual database entry only (cannot register via API — blocked for security) | `/admin` | Full CRUD on movies, view all theatres, approve/reject theatres, full oversight |

**Use Cases by Actor:**

**User (End Customer):**

- UC-01: Register a new account with name, email, and password
- UC-02: Log in with email and password; receive JWT cookie
- UC-03: Log out; clear JWT cookie from browser
- UC-04: Browse all movies on the home page
- UC-05: View detailed information about a specific movie
- UC-06: View all theatres and shows for a movie on a specific date
- UC-07: Select multiple seats from the interactive seat map
- UC-08: Initiate payment via Razorpay checkout modal
- UC-09: View booking confirmation after successful payment
- UC-10: View complete booking history with all details

**Partner (Theatre Owner):**

- UC-11: Register as a partner during sign-up
- UC-12: Log in and access the partner dashboard
- UC-13: Add a new theatre (starts as inactive pending approval)
- UC-14: View all own theatres and their approval status
- UC-15: Update theatre details (name, address, phone, email)
- UC-16: Delete a theatre
- UC-17: Create a show for an approved theatre (select movie, date, time, seats, price)
- UC-18: Update show details
- UC-19: Delete a show
- UC-20: View all shows for a specific theatre

**Admin (System Administrator):**

- UC-21: Log in and access the admin dashboard
- UC-22: Add a new movie to the platform catalog
- UC-23: Update movie information
- UC-24: Delete a movie from the catalog
- UC-25: View all theatres across the platform
- UC-26: Approve a theatre registration (set `isActive: true`)
- UC-27: Reject or deactivate a theatre (set `isActive: false`)

### 3.4 Use Case Diagram

**Figure 3.01: Use Case Diagram**

```
┌───────────────────────────────────────────────────────────────────────────────┐
│                        Movie Ticket Booking System                            │
│                                                                               │
│  ┌──────────┐                                                                 │
│  │          │────── UC-01: Register Account                                   │
│  │          │────── UC-02: Login                                              │
│  │          │────── UC-03: Logout                                             │
│  │   USER   │────── UC-04: Browse All Movies                                  │
│  │(Customer)│────── UC-05: View Movie Details                                 │
│  │          │────── UC-06: View Theatres & Shows by Movie + Date              │
│  │          │────── UC-07: Select Seats from Seat Map                         │
│  │          │────── UC-08: Pay via Razorpay Checkout Modal                    │
│  │          │────── UC-09: View Booking Confirmation                          │
│  │          │────── UC-10: View Booking History                               │
│  └──────────┘                                                                 │
│                                                                               │
│  ┌──────────┐                                                                 │
│  │          │────── UC-11: Register as Partner                                │
│  │          │────── UC-12: Login / Logout                                     │
│  │ PARTNER  │────── UC-13: Add Theatre                                        │
│  │ (Theatre │────── UC-14: View Own Theatres                                  │
│  │  Owner)  │────── UC-15: Update Theatre                                     │
│  │          │────── UC-16: Delete Theatre                                     │
│  │          │────── UC-17: Create Show ─────── «includes» ──► UC-14           │
│  │          │────── UC-18: Update Show                                        │
│  │          │────── UC-19: Delete Show                                        │
│  │          │────── UC-20: View Shows for Theatre                             │
│  └──────────┘                                                                 │
│                                                                               │
│  ┌──────────┐                                                                 │
│  │          │────── UC-21: Login / Logout                                     │
│  │          │────── UC-22: Add Movie                                          │
│  │  ADMIN   │────── UC-23: Update Movie                                       │
│  │          │────── UC-24: Delete Movie                                       │
│  │          │────── UC-25: View All Theatres                                  │
│  │          │────── UC-26: Approve Theatre                                    │
│  │          │────── UC-27: Reject / Deactivate Theatre                        │
│  └──────────┘                                                                 │
│                                                                               │
│  ┌──────────┐                                                                 │
│  │ RAZORPAY │────── UC-R1: Process Payment (Client-Side Checkout Modal)       │
│  │(External │────── UC-R2: Return Payment Credentials for Signature Verify    │
│  │  System) │                                                                 │
│  └──────────┘                                                                 │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘
```

*Figure 3.01: Use Case diagram showing four actors (User, Partner, Admin, Razorpay) and their associated use cases within the Movie Ticket Booking System boundary.*

### 3.5 Feature Set

**Table 3.04: Backend API Features**

| # | Category | Feature | Description | API Endpoint | Access Level |
|---|----------|---------|-------------|--------------|--------------|
| 1 | Auth | User Registration | Sign up with name, email, password, and role. Admin registration blocked via API. | POST /api/auth/register | Public |
| 2 | Auth | User Login | Authenticate with email/password; JWT issued in httpOnly cookie (10-day expiry). | POST /api/auth/login | Public |
| 3 | Auth | Session Validation | Validate JWT cookie and return current user data (password excluded). | GET /api/auth/current-user | Authenticated |
| 4 | Auth | User Logout | Clear JWT cookie using `res.clearCookie()` with matching security flags. | POST /api/auth/logout | Authenticated |
| 5 | Auth | Role-Based Middleware | `requireRole(...roles)` factory generates role-checking middleware for any combination. | Middleware layer | System |
| 6 | Movie | Add Movie | Admin adds movie with title, genre, duration, rating, poster URL, language, release date. | POST /api/movie/add | Admin only |
| 7 | Movie | Update Movie | Admin edits any field of an existing movie by MongoDB ObjectId. | PUT /api/movie/update | Admin only |
| 8 | Movie | Delete Movie | Admin permanently removes a movie by ObjectId. | DELETE /api/movie/delete-movie/:id | Admin only |
| 9 | Movie | List All Movies | Fetch all movies in the catalog; primary data source for user Home page. | GET /api/movie/all | Public |
| 10 | Movie | Get Single Movie | Fetch a specific movie by ObjectId for the movie detail page. | GET /api/movie/:id | Public |
| 11 | Theatre | Add Theatre | Partner registers theatre (name, address, email, phone); starts inactive pending admin approval. Owner auto-set to partner's user ID. | POST /api/theatre/add | Partner / Admin |
| 12 | Theatre | List All Theatres | Admin views all theatres across the platform for oversight and approval management. | GET /api/theatre/all | Partner / Admin |
| 13 | Theatre | Get Own Theatres | Partners view only their own theatres; ownership check prevents cross-partner access. Admins can view any owner's theatres. | POST /api/theatre/get-all-theatres-by-owner | Authenticated |
| 14 | Theatre | Update Theatre | Modify theatre details; partners can only update theatres they own — ownership verified server-side. | PUT /api/theatre/update | Partner / Admin |
| 15 | Theatre | Delete Theatre | Remove a theatre; partners can only delete their own — ownership verified before deletion. | PUT /api/theatre/delete | Partner / Admin |
| 16 | Theatre | Approve/Reject Theatre | Admin toggles `isActive` flag to approve or reject a theatre registration. | PUT /api/theatre/update | Admin only |
| 17 | Show | Create Show | Link movie to theatre with date, time, total seats, and ticket price; theatre ownership verified server-side. | POST /api/shows/add | Partner / Admin |
| 18 | Show | Update Show | Modify show details; partners restricted to shows in their own theatres. | PUT /api/shows/update | Partner / Admin |
| 19 | Show | Delete Show | Remove a show; ownership checked via populated theatre reference before deletion. | POST /api/shows/delete | Partner / Admin |
| 20 | Show | Get Shows by Theatre | View all shows for a specific theatre with populated movie and theatre data. | POST /api/shows/get-all-shows | Partner / Admin |
| 21 | Show | Get Theatres by Movie | Return all theatres showing a movie on a specific date, grouped by unique theatre. | POST /api/shows/get-all-theatres-by-movie | Public |
| 22 | Show | Get Show Details | Fetch complete show info with populated movie and theatre data for booking page. | POST /api/shows/get-show-by-id | Public |
| 23 | Booking | Seat Selection | Interactive grid seat map (10 columns); click to select/deselect; color-coded legend (available, selected, booked). | Frontend (BookShow.jsx) | User only |
| 24 | Booking | Create Order | Create pending booking in MongoDB, then Razorpay order via SDK; return orderId, bookingId, keyId, amount. | POST /api/booking/create-order | User only |
| 25 | Booking | Payment Processing | Razorpay checkout modal on same page; supports cards, UPI, net banking, wallets. Handler callback returns credentials. | Razorpay Client-Side Modal | External |
| 26 | Booking | Payment Verification | HMAC SHA256 signature verification, seat conflict detection, booking status update, bookedSeats array update. | POST /api/booking/verify-payment | User only |
| 27 | Booking | View Bookings | User's past bookings with populated show, movie, and theatre details via Mongoose populate(). | POST /api/booking/get-user-bookings | Authenticated |

**Table 3.05: Frontend Page Features**

| # | Page | Route | Description | Access |
|---|------|-------|-------------|--------|
| 1 | Landing Page | / | Marketing/welcome page for unauthenticated visitors. Entry point to the application. | Public |
| 2 | Login | /login | Email/password authentication form. Wrapped in `PublicRoute` — redirects to /home if already logged in. | Public (guest only) |
| 3 | Register | /register | Registration form with name, email, password, and role selection. Wrapped in `PublicRoute`. | Public (guest only) |
| 4 | Home | /home | Movie catalog displaying all movies as poster cards in a responsive grid. Protected by `ProtectedRoute` and `RoleBasedRoute` (user only). | User only |
| 5 | Single Movie | /singleMovie/:id/ | Movie detail page showing movie information and a date picker. Displays theatres and their shows for the selected date. | User only |
| 6 | Book Show | /bookshow/:id | Seat selection page with interactive seat map, booking summary (selected seats, total price), and "Pay Now" button that opens the Razorpay checkout modal. | User only |
| 7 | Payment Success | /payment-success | Post-payment page that receives booking data via React Router state (navigate with `{ state: { bookingData } }`) and displays confirmation or error message. Offers navigation to bookings or home. | User only |
| 8 | My Bookings | /my-bookings | Booking history page listing all past bookings with show details, seat numbers, and payment amounts. | User only |
| 9 | Admin Dashboard | /admin | Tabbed interface with Movie Management (add/edit/delete movies) and Theatre Management (view all theatres, toggle approval). | Admin only |
| 10 | Partner Dashboard | /partner | Theatre management interface with ability to add theatres, view own theatres, and manage shows via a modal dialog. | Partner only |

---

## 4. Payments Integration

### 4.1 How Payment Gateways Work

A payment gateway is a technology service that acts as an intermediary between a merchant (the application) and the financial institutions that process the transaction. It securely authorizes credit and debit card payments for online transactions by encrypting sensitive card data and routing it through the appropriate payment networks.

The payment ecosystem involves multiple participants working together to process a single transaction in a matter of seconds. Understanding this ecosystem is essential for any developer building payment-enabled applications.

**Figure 4.01: Payment Gateway Architecture**

```
┌──────────┐    ┌──────────────┐    ┌─────────────────┐    ┌──────────────┐    ┌──────────┐
│          │    │              │    │                 │    │              │    │          │
│ Customer │───►│  Our Server  │───►│ Payment Gateway │───►│  Acquiring   │───►│  Card    │
│ (Browser)│    │  (Express)   │    │ (Razorpay)      │    │    Bank      │    │ Network  │
│          │◄───│              │◄───│                 │◄───│ (Merchant's) │◄───│(Visa/MC/ │
│          │    │              │    │                 │    │              │    │  RuPay)  │
└──────────┘    └──────────────┘    └─────────────────┘    └──────────────┘    └──────────┘
                                                                                    │
                                                                               ┌────▼─────┐
                                                                               │ Issuing  │
                                                                               │   Bank   │
                                                                               │(Customer's│
                                                                               │   Bank)  │
                                                                               └──────────┘
```

*Figure 4.01: Simplified payment gateway architecture showing the flow of a transaction from the customer's browser through the merchant server, payment gateway, acquiring bank, card network, and issuing bank.*

**Key Participants in a Payment Transaction:**

1. **Customer (Cardholder):** The end user who initiates the payment by entering their payment details (card number, UPI ID, net banking credentials, or wallet) in the payment gateway's checkout interface.

2. **Merchant Server (Our Express Backend):** The application server that creates a payment order with the gateway, specifying the amount, currency, and metadata. It never handles raw card data directly.

3. **Payment Gateway (Razorpay):** The technology provider that securely collects payment information, encrypts it, tokenizes it, and routes the authorization request to the acquiring bank. The gateway handles PCI DSS compliance on behalf of the merchant. Razorpay natively supports UPI, net banking, cards, and wallets for Indian transactions.

4. **Acquiring Bank (Merchant's Bank):** The financial institution that holds the merchant's bank account and receives the funds after settlement. It communicates with the card network to process the authorization.

5. **Card Network (Visa, Mastercard, RuPay):** The network that routes the authorization request between the acquiring bank and the issuing bank. It also enforces network-level fraud rules.

6. **Issuing Bank (Customer's Bank):** The financial institution that issued the customer's card or manages their UPI-linked account. It verifies the payment details, checks the available balance/credit limit, and either approves or declines the transaction.

The entire authorization process typically completes within 2–5 seconds, with the payment gateway abstracting away the complexity of bank-to-bank communication, currency conversion, fraud detection, and regulatory compliance.

### 4.2 Payment Flow in This Application

This application uses **Razorpay Checkout** — a client-side modal approach where the payment interface opens directly on the merchant's page. Unlike redirect-based checkout flows (where the user leaves the site), Razorpay's checkout modal keeps the user on the same page throughout the payment process. The modal is invoked via `new window.Razorpay(options).open()` and handles card details, UPI, net banking, and wallet payments without any sensitive data touching the application server [1].

**Figure 4.02: Razorpay Payment Flow**

```
Step 1:  User selects seats on the BookShow page and clicks "Pay Now"
          │
Step 2:  Backend creates a PENDING booking in MongoDB, then creates a Razorpay
          │    order via razorpay.orders.create({ amount * 100, currency: "INR" })
          │    Returns: orderId, bookingId, keyId, amount, currency
          │
Step 3:  Frontend opens Razorpay checkout modal on the SAME page
          │    new window.Razorpay(options).open()
          │    (Payment details never touch our server — handled entirely by Razorpay)
          │
Step 4:  User enters card/UPI/net banking/wallet details IN THE MODAL
          │    Razorpay handles validation, 3D Secure, OTP, UPI intent
          │
Step 5:  On successful payment, Razorpay calls the handler callback with:
          │    { razorpay_order_id, razorpay_payment_id, razorpay_signature }
          │
Step 6:  Backend verifies HMAC SHA256 signature and checks for seat conflicts:
          │    generated = HMAC_SHA256(order_id + "|" + payment_id, KEY_SECRET)
          │    If valid and no conflicts → booking.status = "completed"
          │    If invalid or conflicts → booking.status = "failed"
          │
Step 7:  Frontend navigates to PaymentSuccess page via React Router state
          │    navigate("/payment-success", { state: { bookingData } })
```

*Figure 4.02: The 7-step payment flow from seat selection to booking confirmation, showing the interaction between the React frontend, Express backend, Razorpay API, and MongoDB. The client-side modal approach keeps the user on the same page throughout, and HMAC SHA256 signature verification ensures payment authenticity.*

**Razorpay Order Creation — Key Code Snippet** (from `server/routes/booking.route.js`):

```javascript
const Razorpay = require("razorpay");
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create Razorpay order (amount in paise: 1 INR = 100 paise)
const order = await razorpay.orders.create({
  amount: amount * 100,
  currency: "INR",
  receipt: `booking_${booking._id.toString()}`,
});
booking.razorpayOrderId = order.id;
await booking.save();
```

**Frontend Razorpay Modal Integration** (from `client/src/pages/Bookshow.jsx`):

```javascript
const options = {
  key: response.data.keyId,       // Public key (safe to expose)
  amount: response.data.amount,
  currency: response.data.currency,
  name: "Movie Tickets",
  description: `Seats: ${selectedSeats.sort((a, b) => a - b).join(", ")}`,
  order_id: response.data.orderId,
  handler: async function (razorpayResponse) {
    // This runs on successful payment — send credentials to server for verification
    const verifyResponse = await verifyPayment({
      razorpay_order_id: razorpayResponse.razorpay_order_id,
      razorpay_payment_id: razorpayResponse.razorpay_payment_id,
      razorpay_signature: razorpayResponse.razorpay_signature,
      bookingId: response.data.bookingId,
    });
    if (verifyResponse.data.success) {
      navigate("/payment-success", { state: { bookingData: verifyResponse.data.data } });
    }
  },
  prefill: { email: user.email },
  theme: { color: "#1677ff" },
};
const rzp = new window.Razorpay(options);
rzp.open();
```

Key implementation details:

- **Currency:** INR (Indian Rupees), with amounts specified in paise (1 INR = 100 paise).
- **Client-Side Modal:** The Razorpay checkout opens as a modal overlay on the same page, providing a seamless user experience without page redirects.
- **Handler Callback:** On successful payment, Razorpay invokes the `handler` function with three credentials needed for server-side verification.
- **React Router State:** After verification, the frontend navigates to the success page using React Router's `navigate()` with state, not URL query parameters — avoiding sensitive data in the URL.
- **Payment Methods:** Razorpay natively supports UPI, credit/debit cards, net banking, and wallets — all within the same modal interface.

### 4.3 Security and Standards — PCI DSS

**PCI DSS (Payment Card Industry Data Security Standard)** is a set of security standards established in 2004 by the PCI Security Standards Council — founded by Visa, Mastercard, American Express, Discover, and JCB International — to ensure that all companies that process, store, or transmit credit card information maintain a secure environment [13].

PCI DSS compliance is not optional — any organization that handles cardholder data must comply, regardless of size. Non-compliance can result in fines of $5,000 to $100,000 per month, increased transaction fees, or loss of the ability to accept card payments.

**Table 4.01: PCI DSS Compliance Levels**

| Level | Description | Annual Transactions | Validation Requirements |
|-------|-------------|---------------------|------------------------|
| Level 1 | Largest merchants and any merchant that has suffered a data breach | > 6 million | Annual on-site security audit by a Qualified Security Assessor (QSA); quarterly network vulnerability scan by an Approved Scanning Vendor (ASV) |
| Level 2 | Large merchants | 1–6 million | Annual Self-Assessment Questionnaire (SAQ); quarterly ASV network scan |
| Level 3 | Medium merchants (e-commerce) | 20,000–1 million | Annual SAQ; quarterly ASV network scan |
| Level 4 | All other merchants | < 20,000 (e-commerce) or < 1 million (other) | Annual SAQ (recommended); quarterly ASV scan (if applicable) |

**How Our Application Achieves PCI Compliance:**

By using **Razorpay Checkout (client-side modal)**, our application qualifies for **SAQ A** — the simplest Self-Assessment Questionnaire. SAQ A applies to merchants that have fully outsourced all cardholder data functions to a PCI DSS compliant third-party service provider, with no electronic storage, processing, or transmission of cardholder data on the merchant's systems. This is the case for our application because:

1. **Card data never touches our server:** The user enters payment details directly in the Razorpay checkout modal, which is served from Razorpay's secure domain. Razorpay is a PCI DSS Level 1 compliant service provider.

2. **No card storage:** Our database stores only Razorpay order IDs (`razorpayOrderId`) and payment IDs (`razorpayPaymentId`) — never card numbers, expiry dates, CVV codes, or UPI PINs.

3. **TLS encryption:** All communication between our server and Razorpay's API occurs over HTTPS/TLS. Razorpay requires TLS 1.2 or higher.

4. **HMAC signature verification:** We verify payment authenticity by computing an HMAC SHA256 signature of `razorpay_order_id|razorpay_payment_id` using the shared key secret and comparing it to the `razorpay_signature` received from the client [1].

**Table 4.02: PCI DSS Requirements Mapping**

| PCI DSS Requirement | How Our Application Addresses It |
|---------------------|----------------------------------|
| Req 1: Install and maintain network security controls | Local development with no exposed ports. express-rate-limit prevents brute-force attacks. |
| Req 3: Protect stored account data | We do not store any cardholder data. Only Razorpay-generated order IDs and payment IDs are stored. |
| Req 4: Protect cardholder data with strong cryptography during transmission | Razorpay Checkout uses TLS 1.2+. Our API communicates with Razorpay exclusively over HTTPS. |
| Req 5: Protect all systems and networks from malicious software | Server dependencies are managed via npm with vulnerability auditing (`npm audit`). |
| Req 6: Develop and maintain secure systems and software | Input validation via Mongoose schemas, NoSQL injection prevention via custom sanitization middleware, rate limiting via express-rate-limit. |
| Req 7: Restrict access to system components and cardholder data by business need-to-know | Role-based access control middleware ensures users can only access endpoints appropriate to their role. |
| Req 8: Identify users and authenticate access to system components | JWT-based authentication with unique user IDs. bcrypt password hashing with unique salts. |
| Req 10: Log and monitor all access to system components and cardholder data | Booking audit trail in MongoDB with timestamps (createdAt, updatedAt). Status transitions (pending → completed/failed) provide an audit log. |
| Req 12: Support information security with organizational policies and programs | Environment variables for secrets (.env, not committed to Git). .gitignore prevents accidental secret exposure. |

### 4.4 Razorpay Payment Verification — HMAC SHA256

After a user completes payment in the Razorpay checkout modal, the frontend receives three values from Razorpay: `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`. The server must verify that these values are genuine (not tampered with by a malicious client) before confirming the booking.

Razorpay uses **HMAC SHA256** (Hash-based Message Authentication Code with SHA-256) for payment verification. Unlike webhook-based systems where the payment provider sends server-to-server notifications, Razorpay's approach requires the client to send the payment credentials to the backend, which then independently verifies them using a shared secret [1].

**Webhooks vs HMAC Verification:**

In many payment systems (such as Stripe), the payment provider uses **webhooks** — server-to-server HTTP POST callbacks sent from the payment gateway to a publicly accessible URL on the merchant's server — to notify the merchant of payment events (payment succeeded, payment failed, refund processed, etc.). Webhooks require the merchant's backend to be publicly reachable on the internet, which creates a challenge during **local development** since `localhost` is not accessible from external servers. Developers using webhook-based gateways must use **HTTP tunneling** tools such as **ngrok** (which creates a temporary public URL that tunnels requests to localhost) or the **Stripe CLI** (which forwards webhook events to a local server) to test payment flows during development.

Razorpay's HMAC SHA256 approach eliminates this complexity entirely — verification happens synchronously in the same request flow without requiring any incoming server-to-server connection.

**Why HMAC SHA256 Verification Is Essential:**

1. **Tamper Detection:** Without verification, a malicious user could send fake payment credentials to the `/verify-payment` endpoint, potentially getting free bookings. The HMAC signature ensures that only Razorpay (which knows the key secret) could have generated the signature.

2. **No Server-to-Server Dependency:** Unlike webhook-based systems, Razorpay's HMAC verification does not require the server to be publicly accessible. There is no need for HTTP tunneling tools like ngrok or the Stripe CLI — the verification works entirely through synchronous API calls.

3. **Synchronous Confirmation:** The verification happens immediately in the same request flow. There is no delay or ordering issue between client-side and server-side confirmation, unlike webhook systems where events may arrive before or after the client redirect.

4. **Simplicity:** A single cryptographic check replaces the complexity of webhook endpoint registration, raw body parsing, signature header extraction, and retry handling.

**Figure 4.03: HMAC SHA256 Signature Verification Flow**

```
Razorpay Server                   Client (React)                 Our Server (Express)
     │                                  │                               │
     │── Payment Success ──────────────►│                               │
     │   handler callback with:         │                               │
     │   {                              │                               │
     │     razorpay_order_id:           │                               │
     │       "order_abc123",            │                               │
     │     razorpay_payment_id:         │                               │
     │       "pay_xyz789",              │                               │
     │     razorpay_signature:          │                               │
     │       "a1b2c3d4e5..."            │                               │
     │   }                              │                               │
     │                                  │                               │
     │                                  │── POST /verify-payment ──────►│
     │                                  │   {                           │
     │                                  │     razorpay_order_id,        │
     │                                  │     razorpay_payment_id,      │
     │                                  │     razorpay_signature,       │
     │                                  │     bookingId                 │
     │                                  │   }                           │
     │                                  │                               │
     │                                  │                    ┌──────────┴───────────┐
     │                                  │                    │ 1. Construct message: │
     │                                  │                    │    order_abc123 +     │
     │                                  │                    │    "|" +              │
     │                                  │                    │    pay_xyz789         │
     │                                  │                    │                       │
     │                                  │                    │ 2. Compute HMAC:      │
     │                                  │                    │    crypto             │
     │                                  │                    │    .createHmac(       │
     │                                  │                    │      "sha256",        │
     │                                  │                    │      KEY_SECRET)      │
     │                                  │                    │    .update(message)   │
     │                                  │                    │    .digest("hex")     │
     │                                  │                    │                       │
     │                                  │                    │ 3. Compare:           │
     │                                  │                    │    generated ===      │
     │                                  │                    │    razorpay_signature │
     │                                  │                    │    ? ✅ VERIFIED       │
     │                                  │                    │    : ❌ REJECTED       │
     │                                  │                    │                       │
     │                                  │                    │ 4. Check seat         │
     │                                  │                    │    conflicts          │
     │                                  │                    │                       │
     │                                  │                    │ 5. Update booking     │
     │                                  │                    │    status: completed  │
     │                                  │                    │                       │
     │                                  │                    │ 6. Add seats to       │
     │                                  │                    │    show.bookedSeats   │
     │                                  │                    └──────────┬───────────┘
     │                                  │                               │
     │                                  │◄── { success: true,          │
     │                                  │      booking details }       │
     │                                  │                               │
```

*Figure 4.03: Detailed HMAC SHA256 signature verification flow showing the 6-step process from receiving Razorpay credentials to confirming the booking. The verification uses the shared key secret that only the server and Razorpay know.*

**Server-Side Verification — Key Snippet** (from `server/routes/booking.route.js`):

```javascript
const crypto = require("crypto");
const message = razorpay_order_id + "|" + razorpay_payment_id;
const generated_signature = crypto
  .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
  .update(message)
  .digest("hex");

if (generated_signature !== razorpay_signature) {
  booking.status = "failed";
  await booking.save();
  return res.send({ success: false, message: "Payment verification failed" });
}
```

**How HMAC SHA256 Works:**

HMAC (Hash-based Message Authentication Code) combines a cryptographic hash function (SHA-256) with a secret key to produce a message authentication code. The process:

1. The **message** is `razorpay_order_id + "|" + razorpay_payment_id` (e.g., `"order_abc123|pay_xyz789"`).
2. The **key** is the `RAZORPAY_KEY_SECRET` — a shared secret known only to Razorpay and our server. It is never sent to the client.
3. The HMAC function computes `SHA256(key ⊕ opad || SHA256(key ⊕ ipad || message))` — a double-hashing process with the key mixed in at both stages.
4. The output is a 64-character hexadecimal string that acts as a digital signature for the specific order-payment pair.

If an attacker tries to forge a payment by altering the `razorpay_payment_id` or `razorpay_order_id`, the generated signature will not match, and the verification will fail.

### 4.5 Razorpay vs Stripe — Why Razorpay

Both Razorpay and Stripe are popular payment gateways suitable for Indian merchants. This project uses Razorpay due to its native support for Indian payment methods and its client-side modal integration that simplifies the development workflow.

**Table 4.03: Razorpay vs Stripe Comparison**

| Feature | Razorpay | Stripe |
|---------|----------|--------|
| **Primary Market** | India (domestic focus) | Global (195+ countries) |
| **Settlement Currency** | INR only | 135+ currencies |
| **UPI Support** | Native (first-class citizen) | Via third-party or Stripe India (limited) |
| **Net Banking** | Native support for all major Indian banks | Limited for India |
| **Wallets** | Paytm, PhonePe, Amazon Pay, etc. (native) | Limited wallet support for India |
| **Integration Model** | Client-side modal (`window.Razorpay(options).open()`) — user stays on same page | Redirect to Stripe-hosted page OR embedded Stripe Elements |
| **Payment Confirmation** | HMAC SHA256 signature verification (client sends credentials to server) | Webhook-based server-to-server notification + client-side verification |
| **Local Dev Complexity** | Simple — no tunneling needed (HMAC verification is synchronous) | Requires Stripe CLI or ngrok for webhook testing during local development |
| **Pricing (India)** | 2% per transaction (no setup fee) | 2% + GST for Indian cards |
| **PCI Compliance** | SAQ A with standard checkout modal | SAQ A with hosted checkout |
| **React Integration** | Load Checkout.js via script tag; use `window.Razorpay` | Redirect to checkout URL OR use `@stripe/react-stripe-js` |
| **Documentation** | Good, India-focused | Excellent, extensive, with interactive examples |
| **Test Mode** | Test API keys with test card numbers | Test API keys with test card numbers |

**Why This Project Uses Razorpay:**

1. **Native Indian Payment Support:** Razorpay provides first-class support for UPI, net banking, and popular Indian wallets (Paytm, PhonePe) — the most common payment methods in India. This makes it ideal for a movie booking application targeting Indian users.

2. **Client-Side Modal (No Redirects):** Razorpay's checkout opens as a modal overlay on the same page, providing a seamless user experience. The user never leaves the application, reducing drop-off rates and eliminating the complexity of managing redirect URLs and session state across domains.

3. **Simpler Local Development:** Since Razorpay uses HMAC signature verification instead of webhooks, the backend does not need to be publicly accessible during development. There is no need for HTTP tunneling tools like ngrok or the Stripe CLI — the verification works entirely through synchronous API calls.

4. **Straightforward Verification:** The HMAC SHA256 verification is a single cryptographic check using Node.js's built-in `crypto` module. It does not require managing webhook endpoints, raw body parsing, or event type filtering.

**Razorpay Integration References:**

For developers building Razorpay integrations, the official documentation provides comprehensive guides:

- Backend Integration (Node.js): https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/ [1]
- React Integration FAQ: https://razorpay.com/docs/payments/server-integration/nodejs/faqs/#3-can-i-integrate-razorpay-checkout-with-reactjs [2]

---

## 5. Security

Security is a fundamental concern in any web application that handles user authentication and financial transactions. This project implements a defense-in-depth strategy with multiple layers of security, each protecting against specific threat categories.

### 5.1 Password Hashing with bcrypt

**bcrypt** is a password-hashing function designed by Niels Provos and David Mazières in 1999, based on the Blowfish block cipher [12]. It is specifically designed for password storage and is intentionally slow — a deliberate design choice that makes brute-force attacks computationally expensive.

**Table 5.01: Hashing Methods Comparison**

| Method | Speed | Security | Vulnerability |
|--------|-------|----------|---------------|
| Plain text storage | N/A | None | Immediate full compromise if database is breached |
| MD5 | ~300 million hashes/sec | Very Low | Vulnerable to rainbow table attacks; collision vulnerabilities; too fast for brute-force resistance |
| SHA-256 | ~100 million hashes/sec | Low | Resistant to collisions but still too fast for password hashing; rainbow tables are effective |
| **bcrypt** | **~5 hashes/sec (cost 10)** | **High** | **Adaptive cost factor makes it intentionally slow; unique salt per hash prevents rainbow tables** |
| Argon2 | Configurable | Very High | Memory-hard function; winner of the Password Hashing Competition (2015); newer alternative to bcrypt |

**Figure 5.01: bcrypt Hashing Process**

```
Input Password: "myPassword123"
         │
         ▼
┌─ 1. Generate Salt ─────────┐  bcrypt.genSalt(10) → "$2b$10$N9qo8uLO..."
└──────────┬─────────────────┘
           ▼
┌─ 2. Hash with Blowfish ───┐  2^10 = 1,024 iterations of key setup
│   Encrypt "OrpheanBeholder │  using password + salt as the key
│   ScryDoubt" repeatedly    │
└──────────┬─────────────────┘
           ▼
┌────────────────────────────────────────────────────────────────────┐
│  Stored: "$2b$10$N9qo8uLOickgx2ZMRZoMye.IjfAkj53BsOygGrlnkPe2fQ │
│           lLXOCm6"                                                 │
│          ^^^^  ^^  ^^^^^^^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^^^^^^^   │
│          algo  cost     salt (22 chars)        hash (31 chars)     │
└────────────────────────────────────────────────────────────────────┘
```

*Figure 5.01: The bcrypt hashing process showing salt generation, password hashing with the Blowfish cipher, and the structure of the resulting 60-character hash string. The salt and hash are stored together, allowing verification without storing the salt separately.*

**Implementation in This Project** (from `server/routes/user.route.js`):

**Registration — Hashing the password before saving to database:**

```javascript
// Generate a random salt with cost factor 10 (1,024 iterations)
const salt = await bcrypt.genSalt(10);
// Hash the password using the generated salt
const hashPwd = bcrypt.hashSync(req.body.password, salt);
// Replace plaintext password with hash before saving
req.body.password = hashPwd;
const newUser = await User(req.body);
await newUser.save();
```

**Login — Comparing entered password with stored hash:**

```javascript
// bcrypt.compare extracts the salt from the stored hash,
// hashes the input with the same salt, and compares
const validPassword = await bcrypt.compare(req.body.password, user.password);
if (!validPassword) {
  return res.send({ success: false, message: "Sorry, invalid password entered!" });
}
```

The elegance of bcrypt is that `bcrypt.compare()` does not need the salt as a separate input — it extracts the salt from the stored hash string (the first 29 characters), hashes the input password with that same salt, and compares the results.

### 5.2 Salt and Encryption

**What is a Salt?**

A salt is a random string of data that is generated uniquely for each user and combined with their password before hashing. The primary purpose of salting is to ensure that even if two users have the same password (e.g., "password123"), their stored hashes will be completely different, preventing pre-computed attacks.

**Table 5.02: Salt Impact on Security**

| Scenario | Password | Salt | Resulting Hash | Rainbow Table Attack? |
|----------|----------|------|----------------|----------------------|
| No salt | "password123" | (none) | `ef92b778bafe...` | **Yes** — Same password always produces the same hash. An attacker can pre-compute a table of common passwords and their hashes, then look up any hash instantly. |
| Same salt for all users | "password123" | "fixedSalt" | `7d2f3a1b9c8e...` | **Partially** — Attacker needs to compute one rainbow table with the known fixed salt. All users with the same password will still have the same hash. |
| **Unique salt per user (bcrypt)** | "password123" | `$2b$10$N9qo8u...` (random) | `$2b$10$N9qo8u...IjfAk...` | **No** — Each user has a unique random salt. Even identical passwords produce different hashes. An attacker would need a separate rainbow table for each user, making the attack computationally infeasible. |

**Table 5.03: Encryption vs Hashing**

| Property | Encryption | Hashing |
|----------|-----------|---------|
| **Reversibility** | Reversible (with the decryption key) | Irreversible (one-way function) |
| **Purpose** | Protect data confidentiality — data must be readable later | Verify data integrity — original data is never needed |
| **Key Required?** | Yes (encryption key + decryption key) | No key needed for hashing; salt is embedded in the hash |
| **Use Case** | HTTPS/TLS communication, database encryption, file encryption | Password storage, checksums, digital signatures |
| **Output Size** | Variable (depends on input size) | Fixed (bcrypt always produces 60 characters) |
| **Examples** | AES-256, RSA, ChaCha20 | bcrypt, Argon2, SHA-256, PBKDF2 |

In this project, we use **hashing** (bcrypt) for passwords because we never need to retrieve the original password. We only need to verify that a user's input, when hashed with the same salt, produces the same hash as what is stored. If we used encryption, a compromised encryption key would expose all passwords; with hashing, even a full database breach reveals no plaintext passwords.

### 5.3 API Rate Limiting — express-rate-limit

**express-rate-limit** is an Express middleware that limits repeated requests to APIs from a single IP address, protecting against brute-force attacks (e.g., trying thousands of password combinations on the login endpoint), DDoS (Distributed Denial of Service) attempts, and general API abuse by automated scripts or bots.

**Implementation** (from `server/index.js`):

```javascript
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15-minute sliding window
  limit: 100,                 // Max 100 requests per window per IP
  message: "Too many requests, please try again later.",
});
app.use(limiter);  // Applied globally to ALL routes
```

When a client exceeds the limit, the server responds with HTTP 429 (Too Many Requests) along with rate limit headers (`RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`) that inform the client how many requests remain and when the window resets. After the 15-minute window expires, the counter resets and the client can make requests again.

**Table 5.04: Rate Limiting Configuration**

| Parameter | Value in Project | Purpose |
|-----------|-----------------|---------|
| `windowMs` | 900,000 ms (15 minutes) | Duration of the sliding window for counting requests |
| `limit` | 100 | Maximum number of requests allowed from a single IP within the window |
| `message` | "Too many requests, please try again later." | Custom error message returned in the HTTP 429 response body |
| `standardHeaders` | true (default in v7+) | Sends `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset` headers |
| `legacyHeaders` | false (default in v7+) | Disables deprecated `X-RateLimit-*` headers |
| `statusCode` | 429 (default) | HTTP status code returned when the limit is exceeded |

### 5.4 NoSQL Injection Prevention — Custom Sanitization Middleware

NoSQL injection is the MongoDB equivalent of SQL injection — attackers inject MongoDB query operators (like `$gt`, `$ne`, `$regex`) through JSON request bodies to manipulate database queries. Since Express.js automatically parses JSON bodies, these operators can be passed directly into Mongoose queries if not sanitized.

**The Threat — NoSQL Injection:**

```javascript
// Normal login request:
POST /api/auth/login
{ "email": "user@example.com", "password": "mypassword" }

// Malicious login request (NoSQL injection):
POST /api/auth/login
{ "email": { "$gt": "" }, "password": { "$gt": "" } }

// Without sanitization, this becomes:
User.findOne({ email: { $gt: "" }, password: { $gt: "" } })
// This returns the FIRST user in the collection — likely the admin!
```

**Why a Custom Middleware Instead of express-mongo-sanitize:**

The popular `express-mongo-sanitize` package is **incompatible with Express 5**. In Express 5, `req.query` is a read-only getter (it returns a frozen object parsed by the `qs` library). When `express-mongo-sanitize` attempts to modify `req.query` in place, it throws a `TypeError: Cannot assign to read only property` error, crashing the server.

To solve this, we implemented a custom sanitization middleware that recursively strips dangerous keys from `req.body` and `req.params`:

**Implementation** (from `server/middlewares/sanitizeMiddleware.js`):

```javascript
function sanitizeObject(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(sanitizeObject);
  const sanitized = {};
  for (const key of Object.keys(obj)) {
    if (key.startsWith("$") || key.includes(".")) continue;
    sanitized[key] = sanitizeObject(obj[key]);
  }
  return sanitized;
}

function mongoSanitize(req, res, next) {
  if (req.body) req.body = sanitizeObject(req.body);
  if (req.params) req.params = sanitizeObject(req.params);
  next();
}
```

**Usage in the Application** (from `server/index.js`):

```javascript
const mongoSanitize = require("./middlewares/sanitizeMiddleware");
app.use(mongoSanitize);  // Applied globally before any route handlers
```

**How It Works:**

```javascript
// Before sanitization (malicious input):
req.body = { email: { "$gt": "" }, password: { "$gt": "" } }

// After sanitization:
req.body = { email: {}, password: {} }
// The $gt operators are stripped — the query returns no results!
```

**Why Skipping req.query Is Safe:** In this application, no route handler uses `req.query` values directly in MongoDB queries. All database operations use data from `req.body` (POST/PUT request payloads) or `req.params` (URL path parameters like `:id`). Express 5's read-only `req.query` actually provides an additional layer of safety since the parsed query object cannot be modified by any middleware.

### 5.5 Hiding Server Details — helmet

**helmet** is a collection of 15 Express middleware functions that set various HTTP response headers to improve security. Its primary function is to hide server implementation details that attackers could use for targeted exploits, and to enable browser security features through headers.

**Table 5.05: Key Headers Set by Helmet**

| Header | Without Helmet | With Helmet | Security Benefit |
|--------|---------------|-------------|-----------------|
| `X-Powered-By` | `Express` (reveals technology) | **Removed entirely** | Attackers cannot identify the server framework to target known Express vulnerabilities |
| `Strict-Transport-Security` | Not set | `max-age=15552000; includeSubDomains` | Forces browsers to use HTTPS for all future requests (HSTS) |
| `X-Content-Type-Options` | Not set | `nosniff` | Prevents browsers from MIME-type sniffing, reducing drive-by download attacks |
| `X-Frame-Options` | Not set | `SAMEORIGIN` | Prevents the page from being embedded in iframes on other domains (clickjacking protection) |
| `X-XSS-Protection` | Not set | `0` (modern approach) | Relies on Content-Security-Policy instead of buggy browser XSS filters |
| `Content-Security-Policy` | Not set | Configurable default policy | Controls which resources (scripts, styles, images) the browser is allowed to load |
| `X-DNS-Prefetch-Control` | Not set | `off` | Prevents browsers from prefetching DNS records, reducing privacy leakage |
| `X-Download-Options` | Not set | `noopen` | Prevents IE from executing downloads in the site's context |

**Without Helmet (default Express response):**
```
HTTP/1.1 200 OK
X-Powered-By: Express        ← Reveals technology stack to attackers!
Content-Type: application/json
```

**With Helmet (secured response):**
```
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=15552000; includeSubDomains
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Content-Type: application/json
```

> **Note:** While `helmet` is a recommended security package for any Express application, it is not currently installed in this project. It can be added with `npm install helmet` and a single line: `app.use(helmet())`.

### 5.6 JWT Cookie-Based Authentication

This project uses **JSON Web Tokens (JWT)** stored in **httpOnly cookies** for session management. This approach was chosen over localStorage or sessionStorage-based token storage because httpOnly cookies are immune to XSS (Cross-Site Scripting) attacks — JavaScript code running in the browser cannot access the cookie's value.

**Table 5.06: Token Storage Comparison**

| Storage Method | XSS Vulnerable? | CSRF Vulnerable? | Persists Across Tabs? | Used in This Project |
|----------------|-----------------|-------------------|-----------------------|---------------------|
| localStorage | **Yes** — Any JavaScript (including injected XSS scripts) can read `localStorage.getItem("token")` | No | Yes | No |
| sessionStorage | **Yes** — Same XSS vulnerability as localStorage | No | No (tab-specific) | No |
| Regular Cookie | **Yes** — JavaScript can read via `document.cookie` | **Yes** — Cookies are sent automatically with requests | Yes | No |
| **httpOnly Cookie** | **No** — The `httpOnly` flag prevents JavaScript access entirely. The cookie is only sent by the browser automatically with HTTP requests. | **Mitigated** with `sameSite: "lax"` — cookie is not sent with cross-site POST requests | Yes | **Yes** |

**Figure 5.02: JWT Authentication Flow**

```
┌──────────┐                    ┌────────────────┐                ┌──────────┐
│ Browser  │                    │ Express Server │                │ MongoDB  │
└────┬─────┘                    └───────┬────────┘                └────┬─────┘
     │ POST /api/auth/login             │                              │
     │ { email, password }              │                              │
     │─────────────────────────────────►│  User.findOne({ email })     │
     │                                  │─────────────────────────────►│
     │                                  │◄─────────────────────────────│
     │                                  │  bcrypt.compare → ✅ Match   │
     │                                  │  jwt.sign({ userId },        │
     │                                  │    JWT_SECRET, { exp: "10d"})│
     │  Set-Cookie: jwtToken=eyJhbG...  │                              │
     │    HttpOnly; Secure; SameSite=Lax│                              │
     │◄─────────────────────────────────│                              │
     │                                  │                              │
     │ GET /api/auth/current-user       │                              │
     │ Cookie: jwtToken=eyJhbG...       │                              │
     │ (browser sends automatically)    │                              │
     │─────────────────────────────────►│  jwt.verify → { userId }     │
     │                                  │  User.findById.select("-pwd")│
     │  { _id, name, email, role }      │                              │
     │◄─────────────────────────────────│                              │
     │                                  │                              │
     │ POST /api/auth/logout            │                              │
     │─────────────────────────────────►│  res.clearCookie("jwtToken") │
     │  Set-Cookie: jwtToken=; Expired  │                              │
     │◄─────────────────────────────────│                              │
```

*Figure 5.02: Complete JWT cookie-based authentication flow showing login (token creation), authenticated requests (automatic cookie sending), and logout (cookie clearing). The httpOnly flag ensures the token is never accessible to JavaScript.*

### 5.7 Role-Based Access Control (RBAC)

The application implements a flexible role-based access control system using a middleware factory pattern. The `requireRole()` function accepts any number of allowed roles and returns a middleware function that checks the authenticated user's role against the allowed list.

**Figure 5.03: Role-Based Middleware Pipeline**

```
Incoming Request (e.g., POST /api/movie/add)
         │
         ▼
┌─ isAuth Middleware ──────────────────────────────────────────┐
│  1. Extract JWT from cookie: req.cookies.jwtToken            │
│  2. Verify token: jwt.verify(token, JWT_SECRET)              │
│  3. Attach to request: req.userId = decoded.userId           │
│  If no/invalid token → 401 "Not authorized"                 │
└──────────────────────────┬───────────────────────────────────┘
                           │
                           ▼
┌─ requireRole("admin") ──────────────────────────────────────┐
│  1. Look up user: User.findById(req.userId)                  │
│  2. Check: allowedRoles.includes(user.role)                  │
│     "admin" in ["admin"]? → ✅ PASS                          │
│     "user" in ["admin"]?  → ❌ 403 "Access denied"           │
└──────────────────────────┬───────────────────────────────────┘
                           │
                           ▼
┌─ Route Handler (addMovies) ─────────────────────────────────┐
│  Business logic executes with guaranteed auth + authorization │
└─────────────────────────────────────────────────────────────┘
```

*Figure 5.03: The two-layer middleware pipeline showing authentication (isAuth) followed by authorization (requireRole). Both must pass before the route handler executes.*

**Middleware Factory Implementation** (from `server/middlewares/roleMiddleware.js`):

```javascript
const requireRole = (...allowedRoles) => {
  return async (req, res, next) => {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ success: false, message: "Access denied." });
    }
    req.user = user;
    next();
  };
};

// Pre-built middleware for common role combinations:
const requireAdmin = requireRole("admin");
const requirePartner = requireRole("partner");
const requireUser = requireRole("user");
const requirePartnerOrAdmin = requireRole("partner", "admin");
```

This factory pattern is highly extensible — adding a new role (e.g., "moderator") only requires adding it to the `role` enum in the User model and creating a new middleware export like `requireModerator = requireRole("moderator")`.

### 5.8 Security Summary

The application implements the following security layers, each addressing a specific threat category:

| Layer | Technology | Threat Addressed | Implementation Location |
|-------|-----------|-----------------|------------------------|
| Password Security | bcrypt (cost factor 10) | Plaintext password exposure, rainbow table attacks | server/routes/user.route.js |
| Authentication | JWT in httpOnly cookies | Session hijacking, XSS token theft | server/routes/user.route.js, server/middlewares/authMiddleware.js |
| Authorization | Role-based middleware (RBAC) | Privilege escalation, unauthorized access | server/middlewares/roleMiddleware.js |
| Rate Limiting | express-rate-limit | Brute-force attacks, DDoS | server/index.js |
| Injection Prevention | Custom sanitization middleware | NoSQL injection attacks | server/middlewares/sanitizeMiddleware.js |
| Payment Security | Razorpay client-side checkout modal | Card data exposure, PCI DSS non-compliance | server/routes/booking.route.js |
| Payment Integrity | HMAC SHA256 signature verification | Payment forgery, tampered credentials | server/routes/booking.route.js |
| Admin Protection | API-level admin registration block | Unauthorized admin account creation | server/routes/user.route.js |
| Ownership Verification | Server-side ownership checks | Partners accessing/modifying other partners' data | server/routes/theatre.route.js, show.route.js |

---

## 6. Development Setup and Deployment

### 6.1 Code Management with GitHub

The project follows standard Git-based version control practices with the source code maintained in a GitHub repository at https://github.com/AbhinavSwami28/movie-ticket-booking-app. Development was organized using feature branches (e.g., `feature/auth`, `feature/movies`, `feature/theatre`, `feature/booking-payment`) that were merged into `main` upon completion.

Development was organized using feature branches:

- `feature/auth` — JWT authentication, bcrypt password hashing, login/register
- `feature/movies` — Movie CRUD operations, admin panel
- `feature/theatre` — Partner dashboard, theatre registration and approval
- `feature/booking-payment` — Razorpay integration, seat selection, payment verification

Each feature branch was merged into `main` upon completion. The `.gitignore` configuration ensures that sensitive and generated files are never committed: `node_modules/` (dependencies — reinstalled via npm), `.env` (secrets), `dist/` (build output), and `.DS_Store` (macOS system files).

### 6.2 One-Command Setup with start.sh

The project includes a comprehensive `start.sh` shell script that automates the entire setup and launch process. A developer can clone the repository and have the full application running with a single command — no manual configuration, dependency installation, or database setup required.

**Usage:**

```bash
git clone https://github.com/AbhinavSwami28/movie-ticket-booking-app.git
cd movie-ticket-booking-app
chmod +x start.sh && ./start.sh
```

**Figure 6.01: start.sh Execution Flow**

```
./start.sh
    │
    ├── 1. Check Node.js Version
    │       Requires Node.js 20+ (for Express 5 compatibility)
    │       If nvm available and version < 20 → auto-switch via "nvm use --lts"
    │       If no nvm and version < 20 → print error and exit
    │
    ├── 2. Check and Install MongoDB
    │       Check if 'mongod' command exists
    │       If missing → brew tap mongodb/brew && brew install mongodb-community
    │       Start service: brew services start mongodb-community
    │
    ├── 3. Install Dependencies
    │       cd server && npm install
    │       cd client && npm install
    │
    ├── 4. Configure Environment
    │       If server/.env missing → copy server/.env.example to server/.env
    │       Print reminder to add Razorpay keys
    │
    ├── 5. Seed Database
    │       node server/seed.js
    │       Seeds: 3 users, 5 movies, 1 theatre, 40 shows
    │       Skips if data already exists
    │
    ├── 6. Start Backend Server
    │       cd server && node index.js &  (port 8001)
    │
    ├── 7. Start Frontend Server
    │       cd client && npm run dev &    (port 5173)
    │
    └── 8. Display Credentials
            ┌──────────────────────────────────────────┐
            │  Admin:   admin@movie.com   / admin123   │
            │  User:    user@movie.com    / user123    │
            │  Partner: partner@movie.com / partner123 │
            └──────────────────────────────────────────┘
            Frontend: http://localhost:5173
            Backend:  http://localhost:8001
```

*Figure 6.01: Complete execution flow of the start.sh script, showing all 8 stages from environment validation to server launch with seeded credentials.*

**Table 6.01: start.sh Script Capabilities**

| Step | Action | Details | Failure Handling |
|------|--------|---------|------------------|
| 1 | Node.js Version Check | Requires Node.js 20+ for Express 5 compatibility. Attempts auto-switch via nvm if available. | Exits with error message if Node.js < 20 and nvm is not available |
| 2 | MongoDB Installation | Checks for `mongod` binary. Installs via Homebrew (`brew install mongodb-community`) if missing. Starts the MongoDB service. | Exits with error if Homebrew is not available and MongoDB is not installed |
| 3 | Dependency Installation | Runs `npm install` in both `server/` and `client/` directories to install all packages. | Exits if npm install fails in either directory |
| 4 | Environment Configuration | Copies `server/.env.example` to `server/.env` if the `.env` file does not exist. The `.env.example` includes default values for `MONGO_DB_URL`, `JWT_SECRET`, and placeholder values for Razorpay keys. | Prints a warning to configure Razorpay API keys if using .env.example defaults |
| 5 | Database Seeding | Executes `seed.js` which creates default users, movies, a theatre, and shows. Uses `insertMany` with existence checks to avoid duplicate data on re-runs. | Skips seeding if collections already contain data |
| 6 | Backend Launch | Starts Express server on port 8001 in the background. | Server errors are logged to the terminal |
| 7 | Frontend Launch | Starts Vite dev server on port 5173 in the background. | Dev server errors are logged to the terminal |
| 8 | Credential Display | Prints a formatted table of seeded user credentials for immediate testing. | Always displays after server launch |

### 6.3 Database Seeding

The `seed.js` script populates the database with realistic default data, allowing developers and reviewers to immediately explore all features of the application without manual data entry.

**Seeding Process:**

1. **Connect** to MongoDB (`mongodb://localhost:27017/movie-ticket-app`)
2. **Seed Users** (3 accounts) — admin, user, and partner accounts with bcrypt-hashed passwords
3. **Seed Movies** (5 Bollywood films) — Dhurandhar (Comedy, 140 min), Pushpa 2 (Action, 180 min), Stree 2 (Horror, 150 min), Singham Again (Action, 165 min), Bhool Bhulaiyaa 3 (Comedy, 155 min)
4. **Seed Theatre** (1 venue) — Vega City Mall Cinemas, Bannerghatta Road, Bangalore; owned by partner@movie.com; pre-approved (`isActive: true`)
5. **Seed Shows** (40 shows) — 8 shows per movie × 5 movies, spread across 4 consecutive days (2 shows per day: matinee + evening), ticket prices ₹200–₹350, 100 seats per show

The script uses existence checks before inserting, so re-running `seed.js` does not create duplicate data.

**Table 6.02: Seeded Default Users**

| Email | Password | Role | Purpose |
|-------|----------|------|---------|
| admin@movie.com | admin123 | Admin | Test admin features: add/edit/delete movies, approve/reject theatres |
| user@movie.com | user123 | User | Test user features: browse movies, select seats, make payments, view bookings |
| partner@movie.com | partner123 | Partner | Test partner features: manage theatres, create/edit/delete shows |

The seeded movies represent recent popular Bollywood releases, providing a realistic catalog for demonstration. The theatre is pre-approved (`isActive: true`) so that shows are immediately visible to users. The 40 shows are distributed across 4 days with matinee and evening slots, ensuring users always see available showtimes regardless of when they test the application.

### 6.4 Handling CORS in Development

**CORS (Cross-Origin Resource Sharing)** is a browser security mechanism that restricts web pages from making requests to a different origin (protocol + domain + port) than the one that served the web page. In development, the frontend runs on `http://localhost:5173` (Vite) and the backend runs on `http://localhost:8001` (Express). Although both are on `localhost`, the different ports make them different origins from the browser's perspective.

Without CORS configuration, the browser blocks cross-origin responses with the error: "Access to XMLHttpRequest ... blocked by CORS policy." Even though both servers run on `localhost`, the different ports (5173 vs 8001) make them different origins from the browser's perspective, triggering CORS restrictions.

To resolve this, the Express server includes CORS headers that explicitly allow the frontend origin and credential transport. For preflight requests (HTTP OPTIONS), the browser sends a preliminary request to check if the cross-origin request is allowed; the CORS middleware handles this automatically.

**Implementation** (from `server/index.js`):

```javascript
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,  // Essential for cookie-based auth across origins
  })
);
```

**Table 6.03: CORS Configuration for Development**

| Header | Value | Purpose |
|--------|-------|---------|
| `Access-Control-Allow-Origin` | `http://localhost:5173` | Specifies the single allowed origin (wildcard `*` cannot be used with credentials) |
| `Access-Control-Allow-Credentials` | `true` | Allows cookies (including the JWT httpOnly cookie) to be sent in cross-origin requests |
| `Access-Control-Allow-Methods` | `GET, POST, PUT, DELETE, OPTIONS` | HTTP methods the client is allowed to use |
| `Access-Control-Allow-Headers` | `Content-Type, Authorization` | Request headers the client is allowed to send |
| `Access-Control-Max-Age` | `86400` (configurable) | How long (in seconds) the browser can cache the preflight response |

Since both the frontend and backend run on `localhost`, cookies with `sameSite: "lax"` work correctly. The `credentials: true` flag in the CORS configuration is essential — without it, the browser would not include the `jwtToken` cookie in cross-origin API requests, breaking authentication.

### 6.5 Environment Variables

Sensitive configuration values are managed through environment variables stored in a `.env` file. The `.env` file is never committed to Git — it is listed in `.gitignore` to prevent accidental exposure of secrets. A `.env.example` file is provided as a template.

**Table 6.04: Environment Variables**

| Variable | Value | Purpose |
|----------|-------|---------|
| `MONGO_DB_URL` | `mongodb://localhost:27017/movie-ticket-app` | Local MongoDB connection string |
| `JWT_SECRET` | Any string (e.g., "my-secret-key") | Secret key used to sign and verify JWT tokens |
| `RAZORPAY_KEY_ID` | `rzp_test_xxxxx` (from Razorpay Dashboard) | Public key for Razorpay SDK initialization; sent to the frontend for checkout modal |
| `RAZORPAY_KEY_SECRET` | `xxxxx` (from Razorpay Dashboard) | Private key for HMAC SHA256 signature verification; never exposed to the client |
| `CLIENT_URL` | `http://localhost:5173` | Frontend URL for CORS configuration |
| `NODE_ENV` | `development` | Environment identifier |

**Obtaining Razorpay API Keys:**

1. Sign up at https://dashboard.razorpay.com/
2. Navigate to Settings → API Keys → Generate Key
3. Copy the `Key ID` (starts with `rzp_test_` in test mode) and `Key Secret`
4. Add them to `server/.env` as `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`

Test mode keys allow making payments with test card numbers (e.g., `4111 1111 1111 1111`) without charging real money.

### 6.6 Local Development Architecture Diagram

**Figure 6.02: Local Development Architecture**

```
┌─────────────────────────────────────────────────────────────────────┐
│                     LOCALHOST (Developer Machine)                     │
│                                                                      │
│  Browser → http://localhost:5173                                     │
│       │                                                              │
│  ┌────▼──────────────────┐   API (CORS)  ┌─────────────────────────┐│
│  │  VITE DEV SERVER      │──────────────►│  EXPRESS SERVER          ││
│  │  Port 5173            │               │  Port 8001              ││
│  │  React 19 + Redux     │               │  Node.js + Express v5   ││
│  │  React Router DOM v7  │               │  JWT, bcrypt, Razorpay  ││
│  │  Ant Design + Axios   │               │  5 route modules        ││
│  └───────────────────────┘               └──────────┬──────────────┘│
│                                             ┌───────┴───────┐       │
│                                       ┌─────▼─────┐  ┌──────▼─────┐│
│                                       │  MongoDB  │  │ Razorpay   ││
│                                       │  Port     │  │ API (HTTPS)││
│                                       │  27017    │  │ No webhooks││
│                                       │  Local    │  │ No tunnels ││
│                                       └───────────┘  └────────────┘│
│                                                                      │
│  start.sh: Node check → MongoDB → npm install → seed → launch       │
└──────────────────────────────────────────────────────────────────────┘
```

*Figure 6.02: Local development architecture showing all components running on the developer's machine. The frontend (Vite on port 5173) communicates with the backend (Express on port 8001) via CORS-enabled HTTP. MongoDB runs locally via Homebrew. Razorpay API calls go over HTTPS to Razorpay's servers — no webhook endpoint or HTTP tunneling is required since payment verification uses HMAC SHA256 signatures.*

---

## 7. Technologies Used

### 7.1 MERN Stack Overview

MERN is an acronym for **MongoDB**, **Express.js**, **React.js**, and **Node.js** — four open-source technologies that together provide a complete full-stack JavaScript framework for building modern web applications. The MERN stack is one of the most popular technology stacks in web development due to its use of a single programming language (JavaScript) across the entire application — from the database query language to the server-side logic to the client-side interface.

The three-tier architecture of the MERN stack — React in the Presentation Tier, Node.js + Express in the Business Logic Tier, and MongoDB in the Data Tier — is illustrated in Figure 2.01 in Section 2.4. Each tier communicates through well-defined interfaces: the frontend communicates with the backend via REST APIs (JSON over HTTP), and the backend communicates with MongoDB via Mongoose ODM queries.

**Why MERN?**

1. **Unified Language:** JavaScript is used across the entire stack — frontend (React), backend (Node.js + Express), and even the database query language (MongoDB uses JSON-like documents). This eliminates the context-switching overhead of using different languages for different tiers.

2. **JSON Everywhere:** Data flows as JSON (JavaScript Object Notation) from the MongoDB database, through the Express API, to the React frontend without any format transformation. MongoDB stores BSON (Binary JSON), Express sends JSON responses, and React consumes JSON natively.

3. **Massive Ecosystem:** npm (Node Package Manager) is the world's largest software registry with over 2 million packages, providing pre-built solutions for authentication (jsonwebtoken), password hashing (bcryptjs), payment processing (razorpay), and virtually any other functionality.

4. **Community and Industry Adoption:** The MERN stack is used by companies like Netflix, Uber, Airbnb, and Meta, and is supported by a large open-source community with extensive documentation, tutorials, and Stack Overflow answers.

### 7.2 MongoDB

**MongoDB** is an open-source, document-oriented NoSQL database developed by MongoDB Inc. (founded in 2007, IPO in 2017). Instead of storing data in rows and columns as in traditional relational databases (MySQL, PostgreSQL), MongoDB stores data as flexible JSON-like documents called BSON (Binary JSON) within collections [3].

**Table 7.01: MongoDB Key Characteristics**

| Feature | Description | Relevance to This Project |
|---------|-------------|--------------------------|
| **Document Model** | Data stored as BSON documents (JSON-like) with nested objects and arrays | Movie, theatre, show, and booking data are naturally represented as documents with nested fields |
| **Schema Flexibility** | Collections do not enforce a rigid schema — documents in the same collection can have different fields | Allows iterative development; new fields can be added without migrations |
| **Horizontal Scaling** | Supports sharding (distributing data across multiple servers) for massive datasets | Architecture is sharding-ready for future scaling |
| **Rich Query Language** | Supports complex queries, aggregation pipelines, geospatial queries, and text search | Show queries filter by movie + date; bookings are populated with nested references |
| **Replication** | Built-in replica sets provide automatic failover and data redundancy | MongoDB can be configured with replica sets for high availability |
| **Mongoose ODM** | Object Document Mapper that provides schema definition, validation, type casting, query building, and reference population | All five models use Mongoose schemas for data integrity; `populate()` joins references |

**How MongoDB is Used in This Project:**

Five collections with Mongoose schemas enforce structure while maintaining document flexibility:

```
users collection:
  { _id, name, email (unique index), password (bcrypt hash), role (enum), timestamps }

movies collection:
  { _id, title, genre, duration, rating, description, posterPath, language, releaseDate, timestamps }

theatres collection:
  { _id, name, address, email, phone, isActive (boolean), owner (ObjectId → users), timestamps }

shows collection:
  { _id, name, date, time, totalSeats, bookedSeats (array), ticketPrice,
    movie (ObjectId → movies), theatre (ObjectId → theatres), timestamps }

bookings collection:
  { _id, show (ObjectId → shows), user (ObjectId → users), seats (array of numbers),
    totalAmount, razorpayOrderId, razorpayPaymentId, status (enum), timestamps }
```

**Real-World Applications of MongoDB:**
- **Netflix** stores billions of records for content metadata, user preferences, and A/B testing data in MongoDB clusters [3].
- **Uber** uses MongoDB for geospatial queries to match riders with drivers and store trip management data [4].
- **eBay** handles its product catalog and search suggestion system using MongoDB's flexible document model [5].

### 7.3 Express.js

**Express.js** is a minimal, unopinionated web application framework for Node.js that provides a robust set of features for building web servers and REST APIs. Created by TJ Holowaychuk in 2010, it is the most widely used web framework in the Node.js ecosystem. This project uses **Express 5**, the latest major version which includes built-in async error handling [6].

**Table 7.02: Express.js Key Features**

| Feature | Description | Usage in This Project |
|---------|-------------|----------------------|
| **Routing** | Declarative HTTP method + URL pattern matching with support for route parameters, query strings, and regex patterns | 5 route modules (user, movie, theatre, show, booking) with GET, POST, PUT, DELETE endpoints |
| **Middleware** | Composable request/response processing pipeline — functions that execute sequentially before reaching the route handler | 6 middleware layers: rate limiter, custom sanitize, JSON parser, CORS, cookie-parser, auth/role middleware |
| **Router** | Modular route grouping via `express.Router()` for code organization | Each route module exports a Router instance mounted at a base path |
| **Error Handling** | Centralized error handling middleware (4-argument function) | Express 5 automatically catches async errors in route handlers |
| **Static Files** | Built-in `express.static()` for serving static assets | Not used (frontend served separately via Vite dev server) |

**Figure 7.01: Express.js Middleware Stack Flow**

```
Incoming HTTP Request
      │
      ▼
┌─ express-rate-limit ───────┐  → 100 req / 15 min per IP
└─────────┬──────────────────┘
          ▼
┌─ custom-sanitize ──────────┐  → Strip $ and . keys from req.body/params
└─────────┬──────────────────┘
          ▼
┌─ express.json() ───────────┐  → Parse JSON request bodies
└─────────┬──────────────────┘
          ▼
┌─ cors() + cookie-parser ───┐  → Allow CLIENT_URL + parse cookies
└─────────┬──────────────────┘
          ▼
┌─ Route → isAuth → role ────┐  → JWT verify → Role check → Handler
└─────────┬──────────────────┘
          ▼
     JSON Response
```

*Figure 7.01: The Express.js middleware stack showing the order of execution from request to response. The custom sanitization middleware replaces express-mongo-sanitize for Express 5 compatibility.*

**Real-World Applications of Express.js:**
- **IBM** uses Express.js extensively in production microservices architectures [6].
- **Accenture** builds enterprise API services on Express.
- **Twitter (X)** uses Express-based services in their backend infrastructure.

### 7.4 React.js

**React.js** is an open-source JavaScript library for building user interfaces, developed and maintained by Meta (formerly Facebook). Originally created by Jordan Walke in 2013, React introduced the concept of a virtual DOM and component-based architecture that has fundamentally changed how web interfaces are built. This project uses **React 19**, the latest version with concurrent rendering features and improved performance [7].

**Table 7.03: React.js Key Concepts Used in This Project**

| Concept | Implementation in This Project |
|---------|-------------------------------|
| **Functional Components** | All 20+ components use function syntax with hooks (no class components) |
| **React Hooks** | `useState` for local state, `useEffect` for side effects, `useSelector`/`useDispatch` for Redux, `useParams`/`useNavigate` for routing |
| **Component Composition** | Nested wrappers: `ProtectedRoute` → `RoleBasedRoute` → Page Component |
| **Client-Side Routing** | React Router DOM v7 with `BrowserRouter`, `Routes`, `Route`, URL parameters (`:id`) |
| **State Management** | Redux Toolkit with `configureStore`, `createSlice`, and `useSelector`/`useDispatch` hooks |
| **UI Library** | Ant Design 6 for pre-built, accessible components: Card, Button, Form, Table, Modal, Spin, Space, Typography |
| **API Layer** | Axios-based service modules (auth.js, movie.js, theatre.js, show.js, booking.js) with centralized base URL configuration |

**Figure 7.02: React Component Tree Architecture**

```
<Provider store={reduxStore}>
  <App>
    <BrowserRouter>
      <Routes>
        ├── /                → <Landing />                            [Public]
        ├── /login           → <PublicRoute> → <Login />              [Guest only]
        ├── /register        → <PublicRoute> → <Register />           [Guest only]
        ├── /home            → <ProtectedRoute> → <RoleBasedRoute>    [User]
        │                       → <Home /> → <MovieCard /> (×N)
        ├── /singleMovie/:id → <ProtectedRoute> → <SingleMovie />    [User]
        ├── /bookshow/:id    → <ProtectedRoute> → <BookShow />       [User]
        ├── /payment-success → <ProtectedRoute> → <PaymentSuccess /> [User]
        ├── /my-bookings     → <ProtectedRoute> → <MyBookings />     [User]
        ├── /admin           → <ProtectedRoute> → <Admin />          [Admin]
        │                       ├── <MovieList /> + <MovieForm />
        │                       └── <TheatreList />
        └── /partner         → <ProtectedRoute> → <Partner />        [Partner]
                                ├── <TheatreListPartner /> + <TheatreForm />
                                └── <ShowModal />
```

*Figure 7.02: React component tree showing the routing structure, protection layers, and component hierarchy. Each page is wrapped in ProtectedRoute (authentication) and RoleBasedRoute (authorization).*

**Redux State Management:**

```
Redux Store (configureStore)
  └── user (createSlice)
       ├── State:
       │    └── userData: { _id, name, email, role } | null
       │
       ├── Reducers:
       │    ├── setUserData(state, action)   → state.userData = action.payload
       │    └── clearUserData(state)         → state.userData = null
       │
       └── Used by:
            ├── ProtectedRoute  → useSelector(state => state.user.userData)
            ├── BookShow        → useSelector(state => state.user.userData)
            ├── Navbar          → useSelector(state => state.user.userData)
            └── Login/Register  → useDispatch(setUserData(user))
```

**Real-World Applications of React:**
- **Facebook and Instagram** are built entirely with React, serving billions of users [7].
- **Netflix** uses React for its TV and web interface.
- **Airbnb** frontend is built with React components.
- **WhatsApp Web** is a React-based single-page application.
- **Dropbox** rebuilt its web interface using React.

### 7.5 Node.js

**Node.js** is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 JavaScript engine. Created by Ryan Dahl in 2009, it enables running JavaScript outside the browser, making it ideal for building server-side applications, command-line tools, and microservices [8].

**Table 7.04: Node.js Key Characteristics**

| Feature | Description | Relevance to This Project |
|---------|-------------|--------------------------|
| **Event-Driven** | Non-blocking I/O model using an event loop for handling concurrent connections | API server handles multiple simultaneous requests (movie queries, booking, payment) without thread overhead |
| **Single-Threaded** | Main thread uses the event loop; heavy computation can offload to worker threads | All Express route handlers run on the event loop; I/O (MongoDB, Razorpay) is non-blocking |
| **V8 Engine** | Google's high-performance JavaScript engine that compiles JS to machine code (JIT compilation) | Fast execution of business logic (bcrypt comparison, seat conflict detection, HMAC computation) |
| **npm Ecosystem** | World's largest package registry with 2M+ packages | 13 runtime dependencies used in this project (express, mongoose, razorpay, bcryptjs, etc.) |
| **Cross-Platform** | Runs identically on Windows, macOS, and Linux | Developed on macOS, runs on any platform with Node.js 20+ |

Node.js uses an **event loop** architecture with six phases: timers (setTimeout, setInterval), pending callbacks (system-level I/O), idle/prepare (internal), poll (incoming requests, DB query results, API responses), check (setImmediate), and close callbacks (socket.on('close')). Most of the application's Express route handlers, MongoDB queries, and Razorpay API calls execute in the **poll phase**, where incoming HTTP requests are received and I/O callbacks are processed.

This non-blocking model allows a single Node.js process to handle thousands of concurrent connections efficiently without the overhead of creating a new thread per connection. When an I/O operation (like a MongoDB query or Razorpay API call) is initiated, Node.js delegates it to the system kernel or thread pool and continues processing other requests. When the I/O completes, the callback is placed in the event queue and processed in the next event loop iteration.

**Real-World Applications of Node.js:**
- **LinkedIn** migrated from Ruby on Rails to Node.js, reducing their server count from 30 to 3 while handling the same traffic [8].
- **PayPal** adopted Node.js and reported building applications twice as fast with 33% fewer lines of code and 200ms faster average response times [9].
- **NASA** uses Node.js for spaceflight data systems and ground control applications.
- **Walmart** handles 500 million page views on Black Friday using Node.js servers.

### 7.6 Supporting Technologies

**Table 7.05: Supporting Technologies Used**

| Technology | Version | Category | Purpose in This Project |
|------------|---------|----------|------------------------|
| **Vite** | 7.2.2 | Build Tool | Lightning-fast development server using native ES modules; production builds via Rollup with tree-shaking and code splitting |
| **Redux Toolkit** | 2.11.0 | State Management | Centralized user authentication state (userData) shared across all components via the Redux store |
| **React Router DOM** | 7.9.6 | Routing | Client-side routing with BrowserRouter, nested Routes, URL parameters (:id), and programmatic navigation (useNavigate) |
| **Ant Design** | 6.0.0-alpha | UI Framework | Pre-built, accessible React components: Card, Button, Form, Table, Modal, Spin, Space, Typography, message (toast notifications) |
| **Axios** | 1.13.2 | HTTP Client | Promise-based HTTP client for all frontend-to-backend API calls; configured with `withCredentials: true` for cookie transport |
| **Moment.js** | 2.30.1 | Date Library | Date formatting (`MMMM DD, YYYY`) and parsing for show date display and date picker integration |
| **Mongoose** | 8.19.2 | ODM | MongoDB object modeling: schema definition, field validation, type casting, reference population via `populate()`, and timestamps |
| **jsonwebtoken** | 9.0.2 | Authentication | JWT token generation (`jwt.sign`) with configurable expiry and verification (`jwt.verify`) with secret key |
| **bcryptjs** | 3.0.2 | Security | Password hashing with auto-generated unique salts; password comparison for login verification |
| **Razorpay** | 2.9.5 | Payments | Server-side Razorpay SDK for creating orders; HMAC SHA256 signature verification via Node.js `crypto` module |
| **cookie-parser** | 1.4.7 | Middleware | Parses the `Cookie` header from incoming HTTP requests and populates `req.cookies` with key-value pairs |
| **dotenv** | 17.2.3 | Configuration | Loads environment variables from the `.env` file into `process.env` at application startup |
| **nodemon** | 3.1.10 | Development | File watcher that automatically restarts the Node.js server when source files change during development |

### 7.7 Real-World Applications of MERN

The technologies, patterns, and architectural decisions used in this movie ticket booking application are directly transferable to a wide range of real-world software systems across multiple industries.

**Table 7.06: Real-World Application Mapping**

| Application Domain | Example Platforms | Similar Features from This Project | MERN Technologies Applied |
|--------------------|-----------------|------------------------------------|--------------------------|
| **E-Commerce** | Amazon, Flipkart, Shopify | Product catalog (movies), shopping cart (seat selection), payment processing, order history (bookings) | MongoDB for product/order data, Razorpay for payments, JWT for auth, role-based admin panel |
| **Event Ticketing** | BookMyShow, Eventbrite, TicketMaster | Venue management (theatres), event scheduling (shows), seat selection, online payment, booking confirmation | Seat map UI, date-based show filtering, Razorpay checkout modal, HMAC signature verification |
| **Food Delivery** | Swiggy, Zomato, DoorDash | Restaurant registration and management (theatre partner), menu items (shows), order processing (booking), payment | Partner role (restaurant owner), admin approval, Razorpay payment, booking history |
| **Hotel/Travel Booking** | MakeMyTrip, Booking.com, Airbnb | Property registration (theatre), room/slot availability (show seats), date-based booking, secure payment | Date-based filtering, availability checking (bookedSeats), Razorpay, MongoDB aggregation |
| **SaaS Platforms** | Slack, Notion, multi-tenant apps | User management, role-based access (admin/user/partner), subscription billing | Role-based middleware, JWT auth, Razorpay subscriptions (extensible from one-time payments) |
| **Healthcare** | Practo, Zocdoc | Clinic/doctor registration (theatre partner), appointment slots (shows), patient booking (user booking) | Partner role for providers, admin for platform oversight, time-slot management, payment |
| **Education** | Coursera, Udemy | Course catalog (movies), enrollment (booking), instructor management (partner), admin oversight | Content CRUD, role-based dashboards, payment for enrollment |

---

## 8. Conclusion

### 8.1 Key Takeaways

This applied software project provided comprehensive, hands-on experience with the following key concepts and technologies:

1. **Full-Stack JavaScript Development with the MERN Stack:** Building both the frontend (React) and backend (Node.js + Express) using JavaScript, with MongoDB as the database, demonstrates the power of a unified-language stack. The seamless flow of JSON data from database to browser without format transformation significantly reduces development complexity and context-switching overhead.

2. **RESTful API Design and Implementation:** Designing a RESTful API with five resource modules (`/api/auth`, `/api/movie`, `/api/theatre`, `/api/shows`, `/api/booking`), proper HTTP methods (GET for retrieval, POST for creation, PUT for updates, DELETE for removal), and consistent JSON response formats (`{ success, message, data }`) teaches the fundamentals of web API architecture that are applicable to any backend system.

3. **Authentication and Authorization — Defense in Depth:** Implementing JWT-based authentication with httpOnly cookies, bcrypt password hashing with unique salts, and a flexible role-based access control system (Admin, Partner, User) using a middleware factory pattern provides a deep understanding of web security. The multi-layered approach (`isAuth` → `requireRole` → `routeHandler`) demonstrates the middleware composition pattern central to Express.js.

4. **Payment Gateway Integration with Razorpay:** Integrating Razorpay with server-side order creation, client-side checkout modal, and HMAC SHA256 signature verification teaches the critical real-world concepts of payment processing, PCI DSS compliance, cryptographic signature verification, and handling edge cases (failed payments, double-booking prevention). The modal-based approach demonstrates how to keep users on the same page during checkout — a pattern used by all major Indian payment platforms.

5. **MVC Architecture and Separation of Concerns:** Organizing the codebase into Models (5 Mongoose schemas), Views (20+ React components), Controllers (route handler functions), and Middleware (authentication + authorization layers) demonstrates a maintainable, scalable application structure that follows industry best practices.

6. **Modern React Patterns:** Using functional components with hooks, Redux Toolkit for centralized state management, React Router v7 for client-side routing with route guards, and Ant Design for accessible UI components illustrates the patterns used in production React applications at scale.

7. **Security as a First-Class Concern:** Implementing multiple layers of security — bcrypt hashing, httpOnly cookies, API rate limiting, NoSQL injection prevention via a custom Express 5-compatible sanitization middleware, HMAC SHA256 signature verification, server-side ownership checks, and admin registration blocking — demonstrates the defense-in-depth security philosophy essential for any production application.

### 8.2 Practical Applications

The skills and technologies mastered through this project have direct, significant real-world applications:

- **MongoDB and Mongoose** skills are applicable to any application requiring flexible data modeling, from content management systems to IoT data platforms. Companies like Netflix, Uber, and eBay rely on MongoDB for handling billions of records with high throughput and low latency.

- **Express.js middleware patterns** form the foundation of most Node.js web servers in production. The composable `isAuth` → `requireRole` → `routeHandler` pipeline pattern is the industry standard for API security. Understanding middleware chaining, error handling, and request/response transformation is essential for any backend developer.

- **React component architecture** — specifically the pattern of `ProtectedRoute` → `RoleBasedRoute` → `PageComponent` — is directly applicable to any multi-role single-page application. React's component model, hooks ecosystem, and virtual DOM are used by Meta, Netflix, Airbnb, and millions of applications worldwide.

- **Razorpay payment integration** knowledge — including order creation, client-side checkout modal invocation, HMAC SHA256 signature verification, and PCI compliance — prepares developers for building any payment-enabled application targeting Indian users, from e-commerce stores to subscription SaaS platforms to marketplace applications. Razorpay's native UPI, net banking, and wallet support covers the full spectrum of Indian payment methods.

- **Automated development setup** experience with the `start.sh` script — including prerequisite checks, dependency installation, database seeding, and multi-service orchestration — provides practical DevOps knowledge applicable to any project that values developer experience and reproducible environments.

### 8.3 Limitations and Suggestions for Improvement

**Table 8.01: Limitations and Suggested Improvements**

| # | Limitation | Impact | Suggested Improvement | Estimated Effort |
|---|-----------|--------|----------------------|-----------------|
| 1 | **No real-time seat updates** | Two users viewing the same show could select the same seat simultaneously; conflict is detected only at payment confirmation time, potentially causing payment failure | Implement **Socket.io** (WebSocket) for real-time seat locking. When a user selects a seat, broadcast the change to all connected clients viewing the same show. Release locks after a timeout or when the user deselects. | Medium (2–3 days) |
| 2 | **No email notifications** | Users receive no email confirmation of their bookings and no digital ticket delivery. Partners receive no notification when their theatres are approved. | Integrate **Nodemailer** with an SMTP service (SendGrid, AWS SES, or Gmail SMTP) to send booking confirmation emails with e-ticket attachments (PDF generation via `pdfkit`). | Medium (2–3 days) |
| 3 | **No password reset** | Users who forget their password have no way to recover their account, leading to permanent lockout. | Implement a "Forgot Password" flow: generate a time-limited reset token (crypto.randomBytes), email it to the user, and provide a reset form that accepts the token and new password. | Low (1–2 days) |
| 4 | **No search or filter** | Users must scroll through all movies to find what they want. As the movie catalog grows, this becomes increasingly unusable. | Add search by title (text input with debounced API calls), filter by genre/language (dropdown selects), and sort by rating/release date (toggle buttons). | Low (1–2 days) |
| 5 | **No input validation middleware** | The server relies solely on Mongoose schema validation. Malformed or oversized requests reach the database layer before being rejected, wasting resources. | Add **express-validator** or **Joi** for request body validation at the middleware level, before any database operations. Validate required fields, data types, string lengths, and email formats. | Low (1 day) |
| 6 | **No automated testing** | No unit tests, integration tests, or end-to-end tests. Bugs may be introduced during refactoring without detection. Code cannot be confidently deployed. | Add **Jest** for unit testing (models, controllers, middleware), **Supertest** for API integration testing (HTTP endpoints), and **Cypress** for end-to-end UI testing (booking flow). | High (5–7 days) |
| 7 | **Hardcoded configuration** | The CORS origin (`http://localhost:5173`) and client API base URL are hardcoded, requiring code changes for deployment to other environments. | Use `process.env.CLIENT_URL` consistently in the server's CORS config. Add a Vite environment variable (`VITE_API_URL`) in the client's config.js for the API base URL. | Low (30 min) |
| 8 | **No centralized error handling** | Errors are caught individually in each route handler with inconsistent response formats. Some routes return `res.send()`, others `res.status().json()`. | Add a global Express error-handling middleware (4-parameter function) and use `next(error)` in route handlers. Standardize error response format: `{ success: false, message, statusCode }`. | Low (1 day) |
| 9 | **No logging system** | Only `console.log` statements for debugging. No structured logs, no log levels, no persistent log storage. Difficult to diagnose production issues. | Integrate **Winston** or **Pino** for structured, leveled logging (info, warn, error) with console and file transports. In production, stream logs to a service like Datadog, Logtail, or AWS CloudWatch. | Low (1 day) |
| 10 | **No image upload** | Movie posters require an external URL (e.g., from IMDB or a CDN). There is no way for admins to upload poster images directly. | Integrate **Cloudinary** (free tier: 25GB) or **AWS S3** for image upload and storage. Add a file upload field to the MovieForm component using `multer` middleware on the server. | Medium (2 days) |
| 11 | **Localhost only** | The application currently runs entirely on localhost and is not deployed to a public cloud environment. External users cannot access it. | Deploy the backend on a platform like **Render** or **Railway**, the frontend on **Netlify** or **Vercel**, and use **MongoDB Atlas** for a cloud-hosted database. Configure CORS and environment variables for the production domain. | Medium (2–3 days) |
| 12 | **helmet not installed** | The `X-Powered-By: Express` header exposes the server technology, and security headers like HSTS and Content-Security-Policy are not set. | Install the `helmet` npm package and add `app.use(helmet())` — a single line that sets 15 security headers. | Very Low (5 min) |
| 13 | **No API documentation** | No Swagger/OpenAPI specification for the API. Frontend developers or third-party integrators have no interactive reference. | Add **swagger-jsdoc** and **swagger-ui-express** for auto-generated, interactive API documentation accessible at `/api-docs`. | Medium (2 days) |
| 14 | **No CI/CD pipeline** | Deployment is manual. No automated testing, linting, or security scanning before deployment. | Add **GitHub Actions** workflow: on push to main, run linting (ESLint), unit tests (Jest), and only deploy if all checks pass. | Medium (1–2 days) |

---

## References

[1] Razorpay. "Build Integration — Node.js Payment Gateway." Razorpay Documentation. Accessed November 2025. https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/

[2] Razorpay. "Can I integrate Razorpay Checkout with ReactJS?" Razorpay FAQ. Accessed November 2025. https://razorpay.com/docs/payments/server-integration/nodejs/faqs/#3-can-i-integrate-razorpay-checkout-with-reactjs

[3] MongoDB, Inc. "Netflix Case Study." MongoDB Customer Case Studies. Accessed December 2025. https://www.mongodb.com/solutions/customer-case-studies/netflix

[4] MongoDB, Inc. "Uber Case Study." MongoDB Customer Case Studies. Accessed December 2025. https://www.mongodb.com/solutions/customer-case-studies/uber

[5] MongoDB, Inc. "eBay Case Study." MongoDB Customer Case Studies. Accessed December 2025. https://www.mongodb.com/solutions/customer-case-studies/ebay

[6] OpenJS Foundation. "Express — Fast, Unopinionated, Minimalist Web Framework for Node.js." Express.js Official Documentation. Accessed November 2025. https://expressjs.com/

[7] Meta Platforms, Inc. "React — The Library for Web and Native User Interfaces." React Official Documentation. Accessed November 2025. https://react.dev/

[8] OpenJS Foundation. "Introduction to Node.js." Node.js Official Documentation. Accessed November 2025. https://nodejs.org/en/learn/getting-started/introduction-to-nodejs

[9] Harrell, J. "Node.js at PayPal." PayPal Engineering Blog, Medium. Published 2013, Accessed December 2025. https://medium.com/paypal-tech/node-js-at-paypal-4e2d1d08ce4f

[10] Razorpay. "Razorpay Payment Gateway — Accept Payments Online." Razorpay Documentation. Accessed December 2025. https://razorpay.com/docs/payments/

[11] Razorpay. "Verify Payment Signature — Server-Side Verification." Razorpay Documentation. Accessed December 2025. https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/#verify-payment-signature

[12] OWASP Foundation. "Password Storage Cheat Sheet." OWASP Cheat Sheet Series. Accessed January 2026. https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

[13] PCI Security Standards Council. "PCI DSS Quick Reference Guide — Understanding the Payment Card Industry Data Security Standard." PCI SSC. Accessed January 2026. https://www.pcisecuritystandards.org/

[14] Fortune Business Insights. "Online Event Ticketing Market Size, Share & COVID-19 Impact Analysis." Fortune Business Insights Report. Published 2024, Accessed February 2026. https://www.fortunebusinessinsights.com/online-event-ticketing-market-106360

---

*This Applied Software Project Report was prepared by Abhinav Sanjay Swami as part of the Master of Science in Computer Science program at Scaler Neovarsity — Woolf, under the supervision of Naman Bhalla. The project was developed from 14 November 2025 to 28 February 2026.*
