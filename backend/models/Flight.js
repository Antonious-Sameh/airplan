const mongoose = require('mongoose');

const FlightSchema = new mongoose.Schema({
    airline: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    price: { type: Number, required: true },
    availableSeats: { type: Number, required: true }
}, { timestamps: true }); // عشان يسجل وقت الإضافة أوتوماتيك

module.exports = mongoose.model('Flight', FlightSchema);