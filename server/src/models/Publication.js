const mongoose = require('mongoose');

const publicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Paper title is required'],
      trim: true
    },
    journal: {
      type: String,
      required: [true, 'Journal name is required'],
      trim: true
    },
    issn: {
      type: String,
      default: '2582-7421'
    },
    volume: {
      type: String,
      trim: true
    },
    issue: {
      type: String,
      trim: true
    },
    publicationDate: {
      type: String,
      required: [true, 'Publication date / month is required'],
      trim: true
    },
    pages: {
      type: String,
      trim: true
    },
    authors: {
      type: [String],
      required: true
    },
    department: {
      type: String,
      default: 'Department of Computer Engineering, Samarth Polytechnic Belhe'
    },
    abstract: {
      type: String,
      required: true,
      trim: true
    },
    keywords: {
      type: [String],
      default: []
    },
    keyHighlights: {
      type: [String],
      default: []
    },
    journalUrl: {
      type: String,
      default: 'https://www.ijrpr.com'
    },
    pdfUrl: {
      type: String,
      required: true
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

publicationSchema.index({ order: 1 });

module.exports = mongoose.model('Publication', publicationSchema);
