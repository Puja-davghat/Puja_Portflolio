const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    board: { type: String, default: '', trim: true },
    startYear: { type: String, required: true, trim: true },
    endYear: { type: String, required: true, trim: true },
    expected: { type: Boolean, default: false },
    percentage: { type: String, default: '', trim: true },
    showPercentage: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

educationSchema.index({ order: 1 });

module.exports = mongoose.model('Education', educationSchema);
