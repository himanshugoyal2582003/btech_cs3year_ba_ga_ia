const express = require('express');
const rateLimit = require('express-rate-limit');
const { z } = require('zod');
const { validateBody } = require('../middlewares/validate');
const { sendSuccess } = require('../utils/apiResponse');
const { runAiConcierge } = require('../services/aiConcierge');

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many AI requests. Please wait a moment and try again.',
    },
  },
});

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        text: z.string().trim().min(1).max(2000),
      })
    )
    .min(1)
    .max(20),
});

router.post('/chat', aiLimiter, validateBody(chatSchema), async (req, res, next) => {
  try {
    const result = await runAiConcierge(req.validatedBody.messages);
    return sendSuccess(res, 200, result);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
