const path = require('path');
const dotenv = require('dotenv');

// Load environment variables before bootstrapping the server.
dotenv.config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');
const User = require('./models/User');

const app = express();

// Allow the frontend to call the API and send cookies when needed.
app.use(
  cors({
    origin: process.env.CLIENT_URL || process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);

// Add common security headers.
app.use(helmet());

// Log requests in development-friendly format.
app.use(morgan('dev'));

// Parse JSON payloads and cookies.
app.use(express.json());
app.use(cookieParser());

// Simple health route for quick API checks.
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'User Management API is running',
  });
});

// Mount feature routes.
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Handle unmatched routes centrally.
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// Register the global error handler as the final middleware.
app.use(errorMiddleware);

// Seed a default admin user only when the database is empty.
const seedAdminUser = async () => {
  const totalUsers = await User.countDocuments();

  if (totalUsers > 0) {
    return;
  }

  await User.create({
    name: 'System Admin',
    email: 'admin@example.com',
    password: 'Admin@1234',
    role: 'admin',
  });

  console.log('Default admin user created: admin@example.com / Admin@1234');
};

// Start the HTTP server after the database is ready.
const startServer = async () => {
  await connectDB();
  await seedAdminUser();

  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${port}`);
  });
};

startServer();
