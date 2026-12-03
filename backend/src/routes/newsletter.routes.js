const express = require('express');
const rateLimit = require('express-rate-limit');
const { z } = require('zod');
const Newsletter = require('../models/Newsletter');
const { validateBody } = require('../middlewares/validate');
const { AppError, sendSuccess } = require('../utils/apiResponse');

const router = express.Router();

const newsletterLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
});

const subscribeSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
});

router.post('/', newsletterLimiter, validateBody(subscribeSchema), async (req, res, next) => {
  try {
    const email = req.validatedBody.email.toLowerCase();
    const existing = await Newsletter.findOne({ email });
    if (existing) {
      throw new AppError(409, 'ALREADY_SUBSCRIBED', 'You are already on our ember dispatch list.');
    }

    const record = await Newsletter.create({ email });
    return sendSuccess(res, 201, { id: record._id }, 'Subscribed to Angaar Labs dispatches!');
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
