const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
    theatreId: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
    showTime: { type: Date, required: true },
    seatsBooked: [{ type: String }],
    totalSeats: { type: Number, required: true, default: 100 }
}, { timestamps: true });

module.exports = mongoose.model('Show', showSchema);
