# Sweety – Blood Glucose Tracker (Frontend)

React frontend for **Sweety**, a web application that allows users to record blood glucose readings and review their reading history and reports.

## Technology Stack

| Area | Technology |
|---|---|
| UI library | React 19 |
| DOM rendering | React DOM 19 |
| Build tool / development server | Vite 8 |
| Client-side routing | React Router DOM 7 |
| Language | JavaScript (ES modules) |
| Styling | CSS |
| API communication | Browser Fetch API |

## Project Structure

```text
Frontend/
└── my-react-app/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/
        │   ├── authApi.js
        │   ├── readingApi.js
        │   └── reportApi.js
        ├── components/
        │   ├── AuthForm.jsx
        │   ├── ErrorMessage.jsx
        │   ├── Layout.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── ReadingRows.jsx
        │   ├── ReadingTable.jsx
        │   └── StatCard.jsx
        ├── context/
        │   └── AuthContext.jsx
        ├── pages/
        │   ├── AddReading.jsx
        │   ├── Dashboard.jsx
        │   ├── Login.jsx
        │   ├── Readings.jsx
        │   ├── Reports.jsx
        │   └── Signup.jsx
        ├── styles/
        │   └── component and page CSS files
        └── utils/
            ├── date.js
            ├── localReadings.js
            └── slots.js
```

## Main Screens and Features

- **Signup:** user registration screen.
- **Login:** user login screen.
- **Dashboard:** overview screen for glucose tracking.
- **Add Reading:** form to submit a glucose value, date, and time slot.
- **Readings:** reading-history screen.
- **Reports:** daily, month-to-date, and monthly report screen.
- **Protected routes:** authenticated application pages are wrapped by `ProtectedRoute`.
- **Reusable UI:** shared layout, form, error message, reading table/rows, and statistic card components.
- **API modules:** authentication, readings, and reports are separated into dedicated files.

## Installation

Open a terminal in the `Frontend/my-react-app` directory:

```bash
npm install
```

## Run the Frontend

Start the Vite development server:

```bash
npm run dev
```

Vite normally serves the application at:

```text
http://localhost:5173
```

Open the URL printed in your terminal if Vite selects a different port.

## Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run the lint script:

```bash
npm run lint
```

## Backend Connection

The current API modules use this backend base URL:

```text
http://localhost:3000
```

| Frontend module | Backend API base |
|---|---|
| `src/api/authApi.js` | `http://localhost:3000/api/auth` |
| `src/api/readingApi.js` | `http://localhost:3000/api/readings` |
| `src/api/reportApi.js` | `http://localhost:3000/api/reports` |

Start the backend before using features that require API data. The backend CORS configuration currently allows `http://localhost:5173`.

## Application Routes

| Route | Screen | Access |
|---|---|---|
| `/signup` | Signup | Public |
| `/login` | Login | Public |
| `/` | Dashboard | Protected |
| `/add-reading` | Add Reading | Protected |
| `/readings` | Reading History | Protected |
| `/reports` | Reports | Protected |

## How the Frontend Works

1. The user signs up or logs in through the authentication screens.
2. The frontend sends authentication requests through `authApi.js`.
3. The authentication context manages the application's user/authentication state.
4. `ProtectedRoute` protects the dashboard and other application pages.
5. Reading operations are sent through `readingApi.js`.
6. Report requests are sent through `reportApi.js`.
7. React Router displays the page that matches the current URL.

## Available NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint |

## Notes

- The frontend is configured to call the backend on port `PORT NUMBER`.
- If the backend port or host changes, update the API base URLs in the three files under `src/api/`.
- This README reflects the uploaded source tree and package manifest. It does not claim deployment, automated frontend tests, or features not verified in those files.
