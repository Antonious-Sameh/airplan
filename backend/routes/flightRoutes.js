const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');

// 1. إضافة رحلة جديدة (للأدمن)
router.post('/add', async (req, res) => {
    try {
        const newFlight = new Flight(req.body);
        const savedFlight = await newFlight.save();
        res.status(201).json(savedFlight);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. عرض كل الرحلات (لليوزر والأدمن)
router.get('/all', async (req, res) => {
    try {
        const flights = await Flight.find();
        res.status(200).json(flights);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;