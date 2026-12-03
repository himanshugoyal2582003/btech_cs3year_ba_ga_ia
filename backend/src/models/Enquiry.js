const mongoose = require('mongoose');

const ENQUIRY_STATUSES = ['NEW', 'READ', 'REPLIED', 'ARCHIVED'];

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, default: '', trim: true, maxlength: 120 },
    budget: { type: String, required: true, trim: true, maxlength: 60 },
    service: { type: String, required: true, trim: true, maxlength: 100 },
    timing: { type: String, default: 'Flexible', trim: true, maxlength: 80 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: 'NEW',
      index: true,
    },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });

module.exports = {
  Enquiry: mongoose.model('Enquiry', enquirySchema),
  ENQUIRY_STATUSES,
};
