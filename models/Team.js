const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  position: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true,
    enum: [
      'Mechanical Design',
      'HVAC Engineering',
      'Simulation & Analysis',
      'Project Management',
      'Quality Assurance',
      'Research & Development'
    ]
  },
  bio: {
    type: String,
    required: true
  },
  education: [{
    degree: String,
    institution: String,
    year: String
  }],
  certifications: [{
    name: String,
    issuer: String,
    year: String
  }],
  experience: {
    type: String,
    required: true
  },
  expertise: [{
    type: String,
    required: true
  }],
  image: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String
  },
  linkedin: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Team', teamSchema); 