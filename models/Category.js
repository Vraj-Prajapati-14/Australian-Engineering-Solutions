const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g., 'service', 'project', 'blog', 'team', etc.
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

// Create compound unique index for name + type combination
categorySchema.index({ name: 1, type: 1 }, { unique: true });

module.exports = mongoose.model('Category', categorySchema); 