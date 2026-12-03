const express = require('express');
const { z } = require('zod');
const { Project, INDUSTRIES } = require('../models/Project');
const { validateBody } = require('../middlewares/validate');
const { authenticate, optionalAuthenticate, requireRole } = require('../middlewares/auth');
const { AppError, sendSuccess } = require('../utils/apiResponse');
const { escapeRegex } = require('../utils/search');

const router = express.Router();

const imageSchema = z.object({
  url: z.string().trim().url('Image must be a valid URL'),
  publicId: z.string().trim().optional().default(''),
});

const createProjectSchema = z.object({
  title: z.string().trim().min(2, 'Title is required').max(140),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only')
    .optional(),
  industry: z.enum(INDUSTRIES),
  summary: z.string().trim().min(10, 'Summary must be at least 10 characters').max(400),
  problem: z.string().trim().min(10, 'Problem statement is required'),
  solution: z.string().trim().min(10, 'Solution statement is required'),
  result: z.string().trim().min(5, 'Result statement is required'),
  coverImage: imageSchema,
  gallery: z.array(imageSchema).optional().default([]),
  techStack: z.array(z.string().trim().min(1)).optional().default([]),
  liveUrl: z.string().trim().optional().default(''),
  clientName: z.string().trim().optional().default(''),
  year: z.coerce.number().int().min(2015).max(2035).optional().default(new Date().getFullYear()),
  featured: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
  isSample: z.boolean().optional().default(true),
  order: z.coerce.number().int().optional().default(0),
});

const updateProjectSchema = createProjectSchema.partial();

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

router.get('/', optionalAuthenticate, async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const sort = String(req.query.sort || 'order,-createdAt');
    const search = req.query.search ? String(req.query.search).trim() : '';
    const industry = req.query.industry ? String(req.query.industry).toUpperCase() : '';
    const featured = req.query.featured;
    const includeUnpublished =
      req.query.includeUnpublished === 'true' && req.user?.role === 'ADMIN';

    const filter = {};
    if (!includeUnpublished) {
      filter.isPublished = true;
    }
    if (industry && INDUSTRIES.includes(industry)) {
      filter.industry = industry;
    }
    if (featured === 'true') {
      filter.featured = true;
    }
    if (search) {
      filter.$or = [
        { title: { $regex: escapeRegex(search), $options: 'i' } },
        { summary: { $regex: escapeRegex(search), $options: 'i' } },
        { clientName: { $regex: escapeRegex(search), $options: 'i' } },
        { techStack: { $elemMatch: { $regex: escapeRegex(search), $options: 'i' } } },
      ];
    }

    const sortObj = {};
    sort.split(',').forEach((part) => {
      const trimmed = part.trim();
      if (!trimmed) return;
      if (trimmed.startsWith('-')) {
        sortObj[trimmed.slice(1)] = -1;
      } else {
        sortObj[trimmed] = 1;
      }
    });

    const [items, total] = await Promise.all([
      Project.find(filter)
        .sort(sortObj)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Project.countDocuments(filter),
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

router.get('/:slug', optionalAuthenticate, async (req, res, next) => {
  try {
    const filter = { slug: req.params.slug.toLowerCase() };
    if (req.user?.role !== 'ADMIN') {
      filter.isPublished = true;
    }

    const project = await Project.findOne(filter).lean();
    if (!project) {
      throw new AppError(404, 'NOT_FOUND', 'Case study not found');
    }

    const nextProject = await Project.findOne({
      isPublished: true,
      _id: { $ne: project._id },
    })
      .sort({ order: 1, createdAt: -1 })
      .select('title slug industry coverImage')
      .lean();

    return sendSuccess(res, 200, { ...project, nextProject: nextProject || null });
  } catch (err) {
    return next(err);
  }
});

router.post(
  '/',
  authenticate,
  requireRole('ADMIN'),
  validateBody(createProjectSchema),
  async (req, res, next) => {
    try {
      const data = { ...req.validatedBody };
      if (!data.slug) {
        data.slug = slugify(data.title);
      }

      const project = await Project.create(data);
      return sendSuccess(res, 201, project, 'Project created successfully');
    } catch (err) {
      return next(err);
    }
  }
);

router.patch(
  '/:id',
  authenticate,
  requireRole('ADMIN'),
  validateBody(updateProjectSchema),
  async (req, res, next) => {
    try {
      const project = await Project.findByIdAndUpdate(
        req.params.id,
        { $set: req.validatedBody },
        { new: true, runValidators: true }
      ).lean();

      if (!project) {
        throw new AppError(404, 'NOT_FOUND', 'Project not found');
      }

      return sendSuccess(res, 200, project, 'Project updated successfully');
    } catch (err) {
      return next(err);
    }
  }
);

router.delete('/:id', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id).lean();
    if (!project) {
      throw new AppError(404, 'NOT_FOUND', 'Project not found');
    }
    return sendSuccess(res, 200, { id: req.params.id }, 'Project deleted');
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
