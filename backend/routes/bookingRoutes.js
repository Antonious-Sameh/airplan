const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

// 1. إنشاء حجز جديد
router.post('/create', async (req, res) => {
    try {
        const { flightId, seats } = req.body;
        
        // نحدث عدد الكراسي المتاحة في الرحلة
        const flight = await Flight.findById(flightId);
        if (!flight || flight.availableSeats < seats) {
            return res.status(400).json({ message: 'No enough seats available!' });
        }

        flight.availableSeats -= seats;
        await flight.save();

        const newBooking = new Booking(req.body);
        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. عرض كل الحجوزات (للأدمن)
router.get('/all', async (req, res) => {
    try {
        const bookings = await Booking.find().populate('flightId'); // populate عشان يجيب بيانات الرحلة كاملة مش بس الـ ID
        res.status(200).json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;