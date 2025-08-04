const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');
const auth = require('../middleware/auth');
const axios = require('axios');

// @route   POST /api/visitors
// @desc    Track visitor
// @access  Public
router.post('/', async (req, res) => {
  try {
    let { page, referrer, country, city, region, timezone, device, browser, os, sessionId } = req.body;
    let ipAddress = req.ip;
    // If running behind a proxy (like in production), try to get real IP
    if (req.headers['x-forwarded-for']) {
      ipAddress = req.headers['x-forwarded-for'].split(',')[0].trim();
    }
    // If location not provided, fetch from IP
    if (!country || !city || !region) {
      try {
        const geoRes = await axios.get(`http://ip-api.com/json/${ipAddress}`);
        if (geoRes.data && geoRes.data.status === 'success') {
          country = country || geoRes.data.country;
          city = city || geoRes.data.city;
          region = region || geoRes.data.regionName;
        }
      } catch (geoErr) {
        // Ignore geolocation errors
      }
    }
    const newVisitor = new Visitor({
      ipAddress,
      userAgent: req.get('User-Agent'),
      page,
      referrer,
      country,
      city,
      region,
      timezone,
      device,
      browser,
      os,
      sessionId
    });
    await newVisitor.save();
    res.json({ msg: 'Visitor tracked successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/visitors
// @desc    Get visitor analytics (admin only)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const visitors = await Visitor.find().sort({ visitDate: -1 });
    res.json(visitors);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/visitors/unique
// @desc    Get unique visitor list (admin only)
// @access  Private
router.get('/unique', auth, async (req, res) => {
  try {
    // Get the most recent visit for each unique sessionId
    const pipeline = [
      { $sort: { visitDate: -1 } },
      { $group: {
          _id: "$sessionId",
          doc: { $first: "$$ROOT" }
        }
      },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { visitDate: -1 } }
    ];
    const uniqueVisitors = await Visitor.aggregate(pipeline);
    res.json(uniqueVisitors);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/visitors/stats
// @desc    Get visitor statistics (admin only)
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const totalVisitors = await Visitor.countDocuments();
    const uniqueVisitors = await Visitor.distinct('sessionId');
    const todayVisitors = await Visitor.countDocuments({
      visitDate: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0))
      }
    });
    const thisWeekVisitors = await Visitor.countDocuments({
      visitDate: {
        $gte: new Date(new Date().setDate(new Date().getDate() - 7))
      }
    });
    const thisMonthVisitors = await Visitor.countDocuments({
      visitDate: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      }
    });

    res.json({
      totalVisitors,
      uniqueVisitors: uniqueVisitors.length,
      todayVisitors,
      thisWeekVisitors,
      thisMonthVisitors
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router; 