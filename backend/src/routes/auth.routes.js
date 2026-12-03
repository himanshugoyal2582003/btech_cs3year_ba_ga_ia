const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const { z } = require('zod');
const User = require('../models/User');
const { validateBody } = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const { AppError, sendSuccess } = require('../utils/apiResponse');

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many login attempts. Please try again in 15 minutes.',
    },
  },
});

const loginSchema = z.object({
  email: z.string().trim().email('A valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

router.post('/login', authLimiter, validateBody(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.validatedBody;
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new AppError(500, 'AUTH_NOT_CONFIGURED', 'Authentication is not configured on the server');
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
    const accessToken = jwt.sign(
      { sub: user._id.toString(), email: user.email, role: user.role, name: user.name },
      secret,
      { expiresIn }
    );

    return sendSuccess(
      res,
      200,
      {
        accessToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      'Signed in successfully'
    );
  } catch (err) {
    return next(err);
  }
});

router.get('/me', authenticate, (req, res) => {
  return sendSuccess(res, 200, {
    id: req.user.sub,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  });
});

module.exports = router;
