const express = require('express');
const router = express.Router();
const Team = require('../models/Team');
const auth = require('../middleware/auth');

// @route   GET /api/team
// @desc    Get all active team members
// @access  Public
router.get('/', async (req, res) => {
  try {
    const team = await Team.find({ isActive: true }).sort({ order: 1 });
    res.json(team);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/team/featured
// @desc    Get featured team members
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const team = await Team.find({ 
      isActive: true, 
      isFeatured: true 
    }).sort({ order: 1 }).limit(6);
    res.json(team);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/team/departments
// @desc    Get all unique team departments (from enum)
// @access  Public
router.get('/departments', (req, res) => {
  const departments = require('../models/Team').schema.path('department').enumValues;
  res.json(departments);
});

// @route   POST /api/team
// @desc    Create a new team member
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const newMember = new Team(req.body);
    const member = await newMember.save();
    res.json(member);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/team/:id
// @desc    Update a team member
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const member = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!member) {
      return res.status(404).json({ msg: 'Team member not found' });
    }
    
    res.json(member);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE /api/team/:id
// @desc    Delete a team member
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const member = await Team.findById(req.params.id);
    
    if (!member) {
      return res.status(404).json({ msg: 'Team member not found' });
    }
    
    await member.remove();
    res.json({ msg: 'Team member removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router; 