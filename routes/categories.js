const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const auth = require('../middleware/auth');

// @route   GET /api/categories
// @desc    Get all categories
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    let query = { isActive: true };
    
    if (type) {
      query.type = type;
    }
    
    const categories = await Category.find(query).sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/categories/all
// @desc    Get all categories (including inactive) - Admin only
// @access  Private
router.get('/all', auth, async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    console.error('Get all categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/categories/:type
// @desc    Get categories by type
// @access  Public
router.get('/:type', async (req, res) => {
  try {
    const categories = await Category.find({ 
      type: req.params.type,
      isActive: true 
    }).sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    console.error('Get categories by type error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/categories
// @desc    Create a new category
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { name, type } = req.body;

    // Check if category already exists
    const existingCategory = await Category.findOne({ 
      name: name.trim(),
      type: type 
    });

    if (existingCategory) {
      return res.status(400).json({ message: 'Category already exists' });
    }

    const category = new Category({
      name: name.trim(),
      type: type
    });

    await category.save();
    res.json(category);
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/categories/:id
// @desc    Update a category
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, type, isActive } = req.body;

    // Check if category exists
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check if name already exists for the same type
    if (name && name !== category.name) {
      const existingCategory = await Category.findOne({ 
        name: name.trim(),
        type: type || category.type,
        _id: { $ne: req.params.id }
      });

      if (existingCategory) {
        return res.status(400).json({ message: 'Category name already exists for this type' });
      }
    }

    // Update category
    category.name = name ? name.trim() : category.name;
    category.type = type || category.type;
    category.isActive = isActive !== undefined ? isActive : category.isActive;

    await category.save();
    res.json(category);
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/categories/:id
// @desc    Delete a category
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/categories/types/all
// @desc    Get all category types
// @access  Public
router.get('/types/all', async (req, res) => {
  try {
    const types = await Category.distinct('type');
    res.json(types);
  } catch (error) {
    console.error('Get category types error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;