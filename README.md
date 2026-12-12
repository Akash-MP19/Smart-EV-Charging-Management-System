# Smart EV Charging & Energy Management System

A web-based Electric Vehicle (EV) Charging Station and Energy Management System developed as a Database Management Systems (DBMS) project. The application manages charging stations, vehicles, charging sessions, energy allocations, automated billing, and administrator access using a MySQL relational database backend.

## Live Demo

[**Launch Smart EV Charging & Energy Management System**](https://smart-ev-charging-flame.vercel.app/)

- **Email:** `admin@smartev.com`
- **Password:** Available on the login page.
- **Access:** Administrator


## Objectives

- Manage EV charging infrastructure and renewable energy allocations.
- Maintain relational integrity and prevent charging point double-booking.
- Automate billing based on energy consumption and tariff plans.
- Provide charging history and station revenue analytics.
- Implement administrator authentication and access control.

## Technologies Used

- **Frontend & Backend:** Next.js 16, React 19, JavaScript
- **Styling:** Tailwind CSS
- **Database:** MySQL
- **Database Driver:** `mysql2/promise`
- **Authentication:** Bcrypt, SHA-256 session token hashing
- **Deployment:** Vercel
- **Cloud Database:** Enzonic MySQL
- **CI/CD:** GitHub Actions

## Main Features

1. **User Management:** Register, search, update, and manage EV customer accounts.
2. **Vehicle Management:** Manage electric vehicles linked to registered users.
3. **Station Management:** Monitor charging stations, capacity, operational status, and energy allocations.
4. **Charging Point Management:** Manage connector types, power ratings, and availability.
5. **Charging Session Tracking:** Track active and completed sessions with concurrency control.
6. **Payment Management:** Calculate charging costs and maintain payment records.
7. **Charging History:** Review historical charging sessions and customer expenditure.
8. **Revenue Analysis:** Analyze station revenue, energy consumption, and session activity.
9. **Administrator Authentication:** Protect application resources through database-backed authentication and session management.

## Database Overview

The system uses 12 relational tables to manage charging operations and administrator authentication.

### Core Management Tables

| Table | Purpose |
|---|---|
| `user` | Customer profiles and contact details |
| `vehicle` | Electric vehicle and ownership records |
| `charging_station` | Station information and operational status |
| `charging_point` | Connector details and availability |
| `charging_session` | Active and historical charging sessions |
| `energy_source` | Available energy sources |
| `station_energy_source` | Station energy allocations |
| `tariff_plan` | Charging rates and billing plans |
| `payment` | Session payment records |

### Authentication Tables

| Table | Purpose |
|---|---|
| `admin_users` | Administrator accounts and password hashes |
| `admin_sessions` | Database-backed session management |
| `admin_login_attempts` | Login attempt tracking and rate limiting |

The database implements primary and foreign keys, relational constraints, views, stored procedures, stored functions, triggers, and ACID transactions.

## Authentication and Security

- Administrator-only access.
- Bcrypt password hashing.
- SHA-256 hashed session tokens.
- HTTP-only session cookies.
- Server-side session validation.
- CSRF protection and parameterized SQL queries.
- IP-based and email-based login rate limiting.
- Maximum 10 failed login attempts within a 15-minute window.
- 24-hour session expiration.
- TLS-enabled cloud database connectivity.

Public demo access provides administrator permissions and is intended only for sample data.

## Project Structure

```text
Smart-EV-Charging-Management-System/
├── app/                  # Application pages and API routes
├── components/           # Reusable UI components
├── db/                   # Database scripts and utilities
├── lib/                  # Database connection and authentication
├── docs/                 # Setup and deployment documentation
├── tests/                # Regression tests
├── .github/workflows/    # Automated verification
├── schema.sql            # Relational database schema
├── data.sql              # Sample dataset
├── .env.local.example    # Environment configuration
├── package.json          # Dependencies and scripts
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Akash-MP19/Smart-EV-Charging-Management-System.git
cd Smart-EV-Charging-Management-System
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the environment

Create a `.env.local` file using `.env.local.example` and configure the MySQL connection and initial administrator credentials.

### 4. Initialize the database

Create a fresh MySQL database and import `schema.sql` and `data.sql`. Ensure table names match the application's queries on case-sensitive MySQL installations.

```bash
npm run db:setup
npm run db:seed-admin
```

### 5. Run the application

```bash
npm run dev
```

Open `http://localhost:3000`.

## Testing and Verification

```bash
node --test tests/*.test.mjs
npm run lint
npm run build
npm audit --omit=dev
```

Automated verification is configured through GitHub Actions. Database-backed authentication tests should be executed only against an isolated test database.

Comprehensive integration, concurrency, and browser testing remain areas for further verification.

## Deployment

The application is deployed on Vercel with an Enzonic cloud-hosted MySQL database.

Database credentials are managed through environment variables. Public demo access is configured separately in the production environment.

- **Application:** [Live Website](https://smart-ev-charging-flame.vercel.app/)
- **Health Check:** [API Health Status](https://smart-ev-charging-flame.vercel.app/api/health)
- **Source Code:** [GitHub Repository](https://github.com/Akash-MP19/Smart-EV-Charging-Management-System)

## Developer

**Akash MP** - [GitHub](https://github.com/Akash-MP19)

---

Smart EV Charging & Energy Management System — A practical implementation of relational database management and full-stack web development.
