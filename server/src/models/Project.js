const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    longDescription: { type: String, default: '' },
    features: [{ type: String, trim: true }],
    techStack: [{ type: String, trim: true }],
    category: {
      type: String,
      required: true,
      enum: ['fullstack', 'ecommerce', 'ai', 'all'],
      default: 'fullstack'
    },
    liveUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    images: [{ type: String }],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['live', 'coming-soon'],
      default: 'live'
    }
  },
  { timestamps: true }
);

projectSchema.index({ category: 1, order: 1 });
projectSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);
