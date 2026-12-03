const express = require('express');
const rateLimit = require('express-rate-limit');
const { z } = require('zod');
const { Enquiry } = require('../models/Enquiry');
const { validateBody } = require('../middlewares/validate');
const { sendSuccess } = require('../utils/apiResponse');
const { sendEnquiryNotification } = require('../utils/mailer');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many enquiries sent. Please wait a few minutes and try again.',
    },
  },
});

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('A valid email is required'),
  company: z.string().trim().max(120).optional().default(''),
  budget: z.string().trim().min(2, 'Please select a budget range').max(60),
  service: z.string().trim().min(2, 'Please select a service').max(100),
  timing: z.string().trim().max(80).optional().default('Flexible'),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little more about your project (at least 10 characters)')
    .max(2000),
});

router.post('/', contactLimiter, validateBody(contactSchema), async (req, res, next) => {
  try {
    const enquiry = await Enquiry.create(req.validatedBody);

    // Fire-and-forget email notification so SMTP hiccups never block the enquiry
    sendEnquiryNotification(enquiry).catch((mailErr) => {
      console.warn('Email notification failed:', mailErr.message);
    });

    return sendSuccess(
      res,
      201,
      { id: enquiry._id },
      "Thanks! We'll get back within 24 hours."
    );
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
