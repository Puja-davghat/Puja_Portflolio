const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, default: 'Pune, India', trim: true },
    type: { type: String, default: 'Full-time', trim: true },
    startDate: { type: String, required: true, trim: true },
    endDate: { type: String, default: null, trim: true }, // null means Present
    responsibilities: [{ type: String, trim: true }],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

experienceSchema.index({ order: 1 });

module.exports = mongoose.model('Experience', experienceSchema);
