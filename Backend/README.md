# Sweety – Blood Glucose Tracker (Backend)

Backend REST API for **Sweety**, a blood glucose tracking application. It provides user authentication, glucose-reading management, and daily/month-to-date/monthly reports.

## Technology Stack

| Area | Technology |
|---|---|
| Runtime | Node.js |
| Server framework | Express.js 5 |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password security | bcryptjs |
| Cross-origin requests | CORS |
| Environment configuration | dotenv |
| Development server | nodemon |

> **Database note:** This uploaded backend uses MongoDB with Mongoose (`MONGODB_URL`). It does not currently use PostgreSQL.

## Project Structure

```text
Backend/
├── server.js
├── package.json
├── .env.example
└── src/
    ├── config/
    │   └── config.js
    ├── controllers/
    │   ├── loginController.js
    │   ├── signupController.js
    │   ├── readingController.js
    │   └── reportController.js
    ├── middleware/
    │   └── authMiddleware.js
    ├── models/
    │   ├── user.js
    │   └── reading.js
    └── routes/
        ├── authRoutes.js
        ├── readingRoutes.js
        └── reportRoutes.js
```

## Main Features

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication for protected APIs.
- Protected user profile endpoint.
- Create, list, view, update, and delete glucose readings.
- Reading validation: integer values from **40 to 600 mg/dL**.
- Four supported daily slots: `fasting`, `breakfast`, `lunch`, and `dinner`.
- Maximum of four readings per user per day, with one reading per slot/date.
- Rejects invalid and future reading dates.
- Daily, month-to-date, and previous-month reports.
- Report statistics: highest, lowest, average, and total readings.

## Installation

Run these commands from the `Backend` directory:

```bash
npm install
```

Create a `.env` file in the `Backend` directory. Use `.env.example` as a reference:

```env
MONGODB_URL=your_mongodb_connection_string
PORT=YOUR PORT NUMBER
JWT_KEY=your_secret_jwt_key
```

Use your own MongoDB connection string and a strong private JWT secret. Do not commit `.env` to GitHub.

## Run the Backend

Development mode (automatically restarts with nodemon):

```bash
npm run dev
```

Normal start:

```bash
npm start
```

The configured default port is **3000**. The API base URL is:

```text
http://localhost:3000
```

Root health-check endpoint:

```http
GET /
```

Expected response:

```json
{
  "success": true,
  "message": "Sweety API is running"
}
```

## API Endpoints

### Authentication

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/auth/signup` | Register a user | Public |
| POST | `/api/auth/login` | Log in a user | Public |
| GET | `/api/auth/profile` | Get the authenticated user's profile | JWT required |

### Glucose Readings

All reading endpoints require a valid JWT bearer token.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/readings` | Add a glucose reading |
| GET | `/api/readings` | Get the authenticated user's readings |
| GET | `/api/readings/:id` | Get one reading |
| PUT | `/api/readings/:id` | Update a reading |
| DELETE | `/api/readings/:id` | Delete a reading |

Example request body for creating/updating a reading:

```json
{
  "date": "2026-12-28",
  "slot": "fasting",
  "value": 110
}
```

### Reports

All report endpoints require a valid JWT bearer token and a `date` query parameter in `YYYY-MM-DD` format.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/reports/daily?date=2026-12-28` | Report for the selected day |
| GET | `/api/reports/month-to-date?date=2026-12-28` | From the first day of the selected month through the selected date |
| GET | `/api/reports/monthly?date=2026-12-28` | Previous calendar month report |

Report statistics include `highest`, `lowest`, `average`, and `totalReadings`. The daily report also returns the readings for the selected date.

## Authentication Header

For protected endpoints, send the token returned by login/signup in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

## Testing

You can test the API using Thunder Client or Postman:

1. Start the backend and confirm the root endpoint responds.
2. Register a user with `POST /api/auth/signup`.
3. Log in with `POST /api/auth/login` and copy the returned token.
4. Add a reading using `POST /api/readings` with the bearer token.
5. Retrieve, update, and delete readings.
6. Test the daily, month-to-date, and monthly report endpoints.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start with nodemon |
| `npm start` | Start with Node.js |

## Important

- Keep credentials and secrets in `.env`; never publish them.
- The frontend development origin currently allowed by CORS is `http://localhost:5173`.
- The frontend API modules currently call `http://localhost:3000`.
- This README describes the uploaded implementation. Confirm endpoint request fields and response shapes against the current controllers before integrating changes.
