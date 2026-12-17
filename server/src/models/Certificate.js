const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Certificate title is required'],
      trim: true
    },
    program: {
      type: String,
      trim: true,
      default: ''
    },
    issuer: {
      type: String,
      required: [true, 'Issuing organization is required'],
      trim: true
    },
    awardType: {
      type: String,
      trim: true,
      default: 'Certificate of Appreciation'
    },
    recipient: {
      type: String,
      trim: true,
      default: 'Puja Davghat'
    },
    issueDate: {
      type: String,
      required: [true, 'Issue date or time period is required'],
      trim: true
    },
    location: {
      type: String,
      trim: true,
      default: 'Pune, India'
    },
    description: {
      type: String,
      required: [true, 'Certificate description or recognition scope is required'],
      trim: true
    },
    signatories: {
      type: [String],
      default: []
    },
    tags: {
      type: [String],
      default: []
    },
    category: {
      type: String,
      enum: ['Scholarship & Mentoring', 'Engineering & Incubation', 'Hackathons & Competitions', 'Technical Training', 'Other'],
      default: 'Scholarship & Mentoring'
    },
    imageUrl: {
      type: String,
      required: [true, 'Certificate preview image is required'],
      trim: true
    },
    credentialUrl: {
      type: String,
      trim: true,
      default: ''
    },
    featured: {
      type: Boolean,
      default: true
    },
    order: {
      type: Number,
      default: 1
    }
  },
  {
    timestamps: true
  }
);

certificateSchema.index({ order: 1 });
certificateSchema.index({ category: 1 });

module.exports = mongoose.model('Certificate', certificateSchema);
