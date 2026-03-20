# MERN User Management System

A full-stack MERN User Management System with JWT authentication, refresh-token sessions, profile management, and role-based access control for `admin`, `manager`, and `user` roles.

## Features

- [x] User registration and login
- [x] JWT-based authentication with refresh token cookie support
- [x] Role-Based Access Control (RBAC)
- [x] Protected frontend routes
- [x] Admin-only user management panel
- [x] Profile update and password change
- [x] Paginated user listing
- [x] Default seeded admin account on first run
- [x] Tailwind CSS responsive UI
- [x] REST API with validation and centralized error handling

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, Vite, React Router DOM v6, Axios, React Hook Form, Yup, Tailwind CSS, React Toastify, Lucide React |
| Backend | Node.js, Express.js, MongoDB, Mongoose, bcryptjs, jsonwebtoken, express-validator, helmet, cors, morgan, dotenv, cookie-parser |
| Tooling | Concurrently, Nodemon, Vite, PostCSS, Autoprefixer |

## Folder Structure

```text
Project Rise/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── vercel.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
├── .gitignore
├── package.json
└── README.md
```

## Setup & Installation

1. Clone the repository.

```bash
git clone <your-repository-url>
cd "Project Rise"
```

2. Install root, backend, and frontend dependencies.

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

3. Create environment files from the examples.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

4. Update `backend/.env` with your MongoDB connection string and JWT secrets.

5. Start both apps together from the project root.

```bash
npm run dev
```

6. Open the apps locally.

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`

## Default Login Credentials

The backend seeds a default admin user on first run if the database is empty.

- Email: `admin@example.com`
- Password: `Admin@1234`
- Role: `admin`

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and receive access token |
| POST | `/api/auth/logout` | Authenticated | Logout and clear refresh token cookie |
| POST | `/api/auth/refresh-token` | Public with cookie | Refresh the access token |
| GET | `/api/auth/me` | Authenticated | Get current logged-in user |
| GET | `/api/users` | Admin | Get paginated users |
| GET | `/api/users/:id` | Admin, Manager | Get a single user |
| PUT | `/api/users/:id/role` | Admin | Update a user's role |
| PUT | `/api/users/:id/status` | Admin | Toggle a user's active status |
| DELETE | `/api/users/:id` | Admin | Delete a user |
| PUT | `/api/users/profile` | Authenticated | Update current user's name |
| PUT | `/api/users/change-password` | Authenticated | Change current user's password |

## Deployment

### Backend on Render

1. Create a new Web Service on Render and connect your repository.
2. Set the root directory to `backend`.
3. Use the build command:

```bash
npm install
```

4. Use the start command:

```bash
npm start
```

5. Add the backend environment variables from `backend/.env.example`.

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set the root directory to `frontend`.
3. Add `VITE_API_URL` to point to your deployed backend URL.
4. Deploy. The included `vercel.json` rewrites all routes to `index.html` so React Router works on refresh.

## Screenshots

Add screenshots here after running the project:

- Login page screenshot
- Register page screenshot
- Dashboard screenshot
- Profile page screenshot
- Admin Users page screenshot
