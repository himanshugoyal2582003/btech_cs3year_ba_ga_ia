const express = require('express');
const { z } = require('zod');
const { Enquiry, ENQUIRY_STATUSES } = require('../models/Enquiry');
const { authenticate, requireRole } = require('../middlewares/auth');
const { validateBody } = require('../middlewares/validate');
const { AppError, sendSuccess } = require('../utils/apiResponse');
const { escapeRegex } = require('../utils/search');

const router = express.Router();

const updateEnquirySchema = z.object({
  status: z.enum(ENQUIRY_STATUSES),
});

router.get('/', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const status = req.query.status ? String(req.query.status).toUpperCase() : '';
    const search = req.query.search ? String(req.query.search).trim() : '';

    const filter = {};
    if (status && ENQUIRY_STATUSES.includes(status)) {
      filter.status = status;
    }
    if (search) {
      filter.$or = [
        { name: { $regex: escapeRegex(search), $options: 'i' } },
        { email: { $regex: escapeRegex(search), $options: 'i' } },
        { company: { $regex: escapeRegex(search), $options: 'i' } },
        { service: { $regex: escapeRegex(search), $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      Enquiry.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Enquiry.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, {
      items,
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    return next(err);
  }
});

router.patch(
  '/:id',
  authenticate,
  requireRole('ADMIN'),
  validateBody(updateEnquirySchema),
  async (req, res, next) => {
    try {
      const enquiry = await Enquiry.findByIdAndUpdate(
        req.params.id,
        { $set: { status: req.validatedBody.status } },
        { new: true }
      ).lean();

      if (!enquiry) {
        throw new AppError(404, 'NOT_FOUND', 'Enquiry not found');
      }

      return sendSuccess(res, 200, enquiry, 'Enquiry status updated');
    } catch (err) {
      return next(err);
    }
  }
);

module.exports = router;
