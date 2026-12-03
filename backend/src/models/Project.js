const mongoose = require('mongoose');

const INDUSTRIES = [
  'REAL_ESTATE',
  'CAFE',
  'CLOTHING',
  'HEALTHCARE',
  'CRM',
  'ECOMMERCE',
  'OTHER',
];

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true,
    },
    industry: {
      type: String,
      enum: INDUSTRIES,
      required: true,
      index: true,
    },
    summary: { type: String, required: true, trim: true, maxlength: 400 },
    problem: { type: String, required: true, trim: true },
    solution: { type: String, required: true, trim: true },
    result: { type: String, required: true, trim: true },
    coverImage: { type: imageSchema, required: true },
    gallery: { type: [imageSchema], default: [] },
    techStack: { type: [String], default: [] },
    liveUrl: { type: String, default: '', trim: true },
    clientName: { type: String, default: '', trim: true },
    year: { type: Number, default: new Date().getFullYear() },
    featured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    isSample: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ title: 'text', summary: 'text', clientName: 'text' });
projectSchema.index({ isPublished: 1, order: 1, createdAt: -1 });

module.exports = {
  Project: mongoose.model('Project', projectSchema),
  INDUSTRIES,
};
