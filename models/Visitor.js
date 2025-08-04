const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  ipAddress: {
    type: String,
    required: true
  },
  userAgent: {
    type: String,
    required: true
  },
  page: {
    type: String,
    required: true
  },
  referrer: {
    type: String
  },
  country: {
    type: String
  },
  city: {
    type: String
  },
  region: {
    type: String
  },
  timezone: {
    type: String
  },
  device: {
    type: String
  },
  browser: {
    type: String
  },
  os: {
    type: String
  },
  sessionId: {
    type: String,
    required: true
  },
  visitDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Visitor', visitorSchema); 