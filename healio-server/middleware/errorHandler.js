const ERROR_MAP = {
  // Auth & General
  EMAIL_TAKEN:         { status: 409, message: 'Email already registered' },
  INVALID_CREDENTIALS: { status: 401, message: 'Invalid credentials' },
  UNAUTHORIZED:        { status: 403, message: 'Not authorized' },
  BAD_REQUEST:         { status: 400, message: 'Bad request' },

  // Habits & Logs
  HABIT_NOT_FOUND:      { status: 404, message: 'Habit not found' },
  LOG_NOT_FOUND:        { status: 404, message: 'Log not found' },
  HEALTH_LOG_NOT_FOUND: { status: 404, message: 'Health snapshot not found for this date' },
  WORKOUT_NOT_FOUND:    { status: 404, message: 'Workout record not found' },
};

export default function errorHandler(err, req, res, next) {
  const isDev = process.env.NODE_ENV === "development";

  const errorKey = err.code || err.message;

  // 🔹 1. Business Errors
  if (ERROR_MAP[errorKey]) {
    const { status, message } = ERROR_MAP[errorKey];
    return res.status(status).json({
      success: false,
      message,
    });
  }

  // 🔹 2. CastError (Invalid Mongo ID)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
    });
  }

  // 🔹 3. ValidationError
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  // 🔹 4. Duplicate Key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];

    return res.status(409).json({
      success: false,
      message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,
    });
  }

  // 🔹 5. JWT Errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token',
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expired',
    });
  }

  // 🔹 6. Unknown Errors
  if (isDev) {
    console.error('--- INTERNAL ERROR ---');
    console.error(err);
  }

  const status = err.statusCode || err.status || 500;

  res.status(status).json({
    success: false,
    message: 'Internal server error',
    ...(isDev && { stack: err.stack }),
  });
}