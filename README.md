# User & Order Management System

A full-stack **User & Order Management System** with JWT authentication, built with Spring Boot (backend) and React + TypeScript (frontend).

**Delivery:** Before Friday 20-2-2026. Include screenshots of the working project (see [Deliverables & Screenshots](#deliverables--screenshots) below).

---

## Tech Stack

| Layer    | Technologies |
|----------|--------------|
| **Backend**  | Java 17, Spring Boot 3.x, Spring Security 6, Spring Data JPA, MySQL 8, JWT (jjwt 0.12.x), Maven, Lombok, Bean Validation |
| **Frontend** | React 18, TypeScript 5, Vite, React Router v6, Axios, TanStack Query v5, Zustand, React Hook Form, Zod, Tailwind CSS |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (React + TS)                   │
│  LoginPage → ProfilePage → OrdersPage                    │
│  Zustand (Auth State) + React Query (Server State)       │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP + JWT Bearer Token
┌────────────────────▼────────────────────────────────────┐
│               SPRING BOOT REST API (:8080)              │
│  JwtAuthFilter → SecurityContext → Controllers          │
│  Services → Repositories → JPA/Hibernate                │
└────────────────────┬────────────────────────────────────┘
                     │ JDBC
┌────────────────────▼────────────────────────────────────┐
│                   MySQL 8 Database                      │
│         users table ←──── orders table                 │
└─────────────────────────────────────────────────────────┘
```

---

## Database Design — ERD

### Diagram (Mermaid)

```mermaid
erDiagram
    users ||--o{ orders : "has"
    users {
        bigint id PK "Primary Key"
        varchar name "NOT NULL"
        varchar email "NOT NULL, UNIQUE"
        varchar password "NOT NULL"
        varchar role "NOT NULL (USER, ADMIN)"
        datetime created_at "NOT NULL"
        datetime updated_at "NOT NULL"
    }
    orders {
        bigint id PK "Primary Key"
        bigint user_id FK "Foreign Key → users.id"
        decimal total_amount "NOT NULL (19,2)"
        varchar status "NOT NULL (PENDING, PROCESSING, COMPLETED, CANCELLED)"
        datetime created_at "NOT NULL"
        datetime updated_at "NOT NULL"
    }
```

### Relationship

| From   | To     | Type        | Description                    |
|--------|--------|-------------|--------------------------------|
| **users** | **orders** | One-to-Many | One user can have many orders. |

### Tables Summary

| Table   | Primary Key | Foreign Keys | Notes |
|---------|-------------|--------------|--------|
| **users**  | `id` (BIGINT, auto-increment) | — | Stores name, email, password, role. |
| **orders** | `id` (BIGINT, auto-increment) | `user_id` → `users.id` | Each order belongs to one user; total_amount, status. |

### ASCII ERD

```
┌──────────────────────┐          ┌──────────────────────┐
│        users          │          │        orders         │
├──────────────────────┤          ├──────────────────────┤
│ PK  id       BIGINT   │◄─────────│ FK  user_id   BIGINT  │
│     name     VARCHAR  │  1    *  │ PK  id        BIGINT  │
│     email    VARCHAR  │          │     total_amount DEC  │
│     password VARCHAR  │          │     status    VARCHAR │
│     role     VARCHAR  │          │     created_at DTTM   │
│     created_at DTTM   │          │     updated_at DTTM   │
│     updated_at DTTM   │          └──────────────────────┘
└──────────────────────┘

Relationship: One User → Many Orders (One-to-Many)
Foreign Key: orders.user_id → users.id
```

---

## Prerequisites

- **Java 17+**
- **Node.js 18+**
- **MySQL 8+**
- **Maven 3.8+**

### Installing Java and Maven (Windows)

If you don’t have Java 17+ or Maven, use **winget** (built into Windows 10/11). Open **PowerShell** and run:

**1. Install Java (choose one; LTS recommended):**

```powershell
# Microsoft OpenJDK 21 (LTS, recommended)
winget install Microsoft.OpenJDK.21 --accept-package-agreements

# Or Oracle JDK 17
winget install Oracle.JDK.17 --accept-package-agreements
```

**2. Install Maven** (winget often doesn’t list Maven; use one of these):

- **Option A – Chocolatey** (if you have [Chocolatey](https://chocolatey.org/install)):

  ```powershell
  choco install maven -y
  ```

- **Option B – Manual:**  
  Download the **Binary zip** from [maven.apache.org/download.cgi](https://maven.apache.org/download.cgi), extract it (e.g. to `C:\Program Files\Apache\maven`), then add the `bin` folder to your [PATH](https://www.java.com/en/download/help/path.html) (e.g. `C:\Program Files\Apache\maven\bin`).

**3. Restart your terminal** (or Cursor), then check:

```powershell
java -version
mvn -version
```

If `java` or `mvn` is still not recognized after install, add their `bin` folders to your [PATH](https://www.java.com/en/download/help/path.html), then **close and reopen** your terminal. Or fix only the current session:

```powershell
$env:Path += ";C:\Program Files\Microsoft\jdk-21.0.10.7-hotspot\bin;C:\Program Files\Apache\apache-maven-3.9.12\bin"
java -version
mvn -version
```

If `winget` is not available, install Java from [Adoptium (Eclipse Temurin)](https://adoptium.net/) or [Oracle JDK](https://www.oracle.com/java/technologies/downloads/), and Maven from [maven.apache.org/download](https://maven.apache.org/download.cgi) (extract the ZIP and add the `bin` folder to your PATH).

---

## Setup

### 1. Database

Create the database (tables are created by JPA with `ddl-auto: update` on first run). Run the SQL **using the MySQL client**, not by pasting SQL directly into PowerShell.

**If `mysql` is in your PATH:**

```powershell
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS user_order_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

**If `mysql` is not in your PATH (Windows):**

1. Find `mysql.exe` (e.g. `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe`, or under XAMPP: `C:\xampp\mysql\bin\mysql.exe`).
2. Run it with the same SQL, e.g.:
   ```powershell
   & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p -e "CREATE DATABASE IF NOT EXISTS user_order_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   ```

**Or use MySQL Workbench / another GUI:** connect to your server, then run:

```sql
CREATE DATABASE IF NOT EXISTS user_order_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE user_order_db;
```

### 2. Backend

```bash
cd backend
```

**Set your MySQL password** (required — the default empty password causes "Access denied"):

- **Option A:** Copy the example and edit:
  ```bash
  copy src\main\resources\application-local.yml.example src\main\resources\application-local.yml
  ```
  Then edit `application-local.yml` and replace `YOUR_MYSQL_PASSWORD_HERE` with your MySQL root password.

- **Option B:** Set the environment variable before running (e.g. in PowerShell):
  ```powershell
  $env:DB_PASSWORD = "your_mysql_password"
  mvn spring-boot:run
  ```

Create `src/main/resources/application.yml` or set environment variables:

| Variable      | Description              | Default |
|---------------|--------------------------|---------|
| `DB_URL`      | MySQL JDBC URL           | `jdbc:mysql://localhost:3306/user_order_db` |
| `DB_USERNAME` | DB user                  | `root`  |
| `DB_PASSWORD` | DB password              | (empty) — **must set** if MySQL has a password |
| `JWT_SECRET`  | JWT signing key (min 32 chars) | (see application.yml) |
| `JWT_EXPIRATION` | Token validity in ms   | `86400000` (24h) |

Run:

```bash
mvn spring-boot:run
```

API runs at **http://localhost:8080**. To verify it is running, open **http://localhost:8080/api/health** in your browser — you should see `{"status":"UP"}`.

### 3. Frontend

```bash
cd frontend
cp .env.example .env
```

In development, the app uses a Vite proxy: requests to `/api` are forwarded to the backend. You can leave `.env` as-is or set `VITE_API_URL=/api`. For production build, set `VITE_API_URL` to your backend URL (e.g. `http://localhost:8080/api`).

Install and run:

```bash
npm install
npm run dev
```

App runs at **http://localhost:5173**.

---

## Environment Variables

### Backend

| Variable        | Description                    | Example |
|-----------------|--------------------------------|---------|
| `DB_URL`        | MySQL connection URL           | `jdbc:mysql://localhost:3306/user_order_db` |
| `DB_USERNAME`   | Database username              | `root`  |
| `DB_PASSWORD`   | Database password              | `secret` |
| `JWT_SECRET`    | Secret for JWT (min 32 chars)  | `your-256-bit-secret-key-here-minimum-32-chars` |
| `JWT_EXPIRATION`| Token expiry in milliseconds   | `86400000` |

### Frontend

| Variable       | Description    | Example |
|----------------|----------------|---------|
| `VITE_API_URL` | Backend API base URL | `http://localhost:8080/api` |

---

## API Documentation

Base URL: `http://localhost:8080/api`

### Public (no auth)

#### POST /auth/register

Register a new user.

**Request:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePass123"
}
```

**Response (201):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "type": "Bearer",
  "expiresIn": 86400000
}
```

#### POST /auth/login

Login and get JWT.

**Request:**

```json
{
  "email": "john@example.com",
  "password": "securePass123"
}
```

**Response (200):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "type": "Bearer",
  "expiresIn": 86400000
}
```

### Protected (Header: `Authorization: Bearer <token>`)

#### GET /users/me

Current user profile.

**Response (200):**

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "USER",
  "createdAt": "2026-02-17T10:00:00"
}
```

#### POST /orders

Create an order for the current user.

**Request:**

```json
{
  "totalAmount": 150.00,
  "status": "PENDING"
}
```

**Response (201):**

```json
{
  "id": 1,
  "totalAmount": 150.00,
  "status": "PENDING",
  "createdAt": "2026-02-17T10:05:00"
}
```

#### GET /orders

List all orders for the current user.

**Response (200):** Array of order objects (same shape as above).

#### GET /orders/{id}

Get one order by ID (only if it belongs to the current user).

**Response (200):** Single order object.

### Error response format

All errors return:

```json
{
  "timestamp": "2026-02-17T10:00:00.000Z",
  "status": 404,
  "error": "Not Found",
  "message": "User not found with id: 1",
  "path": "/api/users/me"
}
```

---

## Token storage decision

JWT is stored as follows:

| Method           | XSS risk | CSRF risk | Persistence   | Role in this app   |
|------------------|----------|-----------|---------------|--------------------|
| localStorage     | High     | None      | Permanent     | Not used           |
| sessionStorage   | Medium   | None      | Tab session   | Fallback on refresh|
| In-memory (Zustand) | Low   | None      | Lost on refresh | Primary          |
| httpOnly cookie  | None     | High      | Configurable  | Not used           |

**Choice:** Primary store is **in-memory (Zustand)**. On load, the app tries to restore the token from **sessionStorage** so that a single tab refresh keeps the user logged in. We avoid **localStorage** to reduce exposure to XSS. For production, consider httpOnly cookies with CSRF protection.

---

## Assumptions and notes

- **Timestamps:** Backend uses `LocalDateTime` (server time). For strict UTC, switch to `Instant` or `ZonedDateTime`.
- **CORS:** Backend allows `http://localhost:5173` for the Vite dev server.
- **Order ownership:** Users only see and access their own orders; enforced in service layer and repository queries.
- **Passwords:** Stored with BCrypt; never returned in API responses.
- **Validation:** Request DTOs use Bean Validation (backend) and Zod + React Hook Form (frontend).

---

## Run commands

| Action   | Backend              | Frontend     |
|----------|----------------------|--------------|
| Run      | `mvn spring-boot:run` | `npm run dev` |
| Build    | `mvn package`        | `npm run build` |
| Test     | `mvn test`           | `npm run lint`  |

---

## Project structure

```
Task/
├── backend/          # Spring Boot API
│   └── src/main/java/com/app/usermanagement/
│       ├── config/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── entity/
│       ├── dto/
│       ├── exception/
│       ├── security/
│       └── enums/
├── frontend/         # React + Vite
│   └── src/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── router/
│       ├── store/
│       ├── types/
│       └── utils/
└── README.md
```

---

## Deliverables & Screenshots

For submission, provide:

- **Repository or ZIP** with two main folders: `/backend` and `/frontend`
- **README** (this file): setup, environment variables, database setup, run commands, assumptions
- **Screenshots** of the working project (take these while the app is running):

| # | Screenshot | What to capture |
|---|------------|------------------|
| 1 | **Login** | Login page with email/password fields (can blur password). Optional: after successful login. |
| 2 | **Sign up** | Register page showing name, email, password and "Backend connected" or successful registration. |
| 3 | **Profile** | Profile page showing user **name**, **email**, and **role** (protected route, logged in). |
| 4 | **Orders** | Orders page: list of user orders and the "Create new order" form (loading/error states if visible). |

**How to run before taking screenshots:**

1. Start MySQL and create DB: `CREATE DATABASE IF NOT EXISTS user_order_db;`
2. Backend: `cd backend` then `mvn spring-boot:run`
3. Frontend: `cd frontend` then `npm install` and `npm run dev`
4. Open **http://localhost:5173** — use Login or Sign up, then open Profile and Orders.

---

## License

MIT.
