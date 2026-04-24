const Theatre = require('../models/Theatre');

exports.addTheatre = async (req, res) => {
    try {
        const theatre = new Theatre(req.body);
        await theatre.save();
        res.status(201).json(theatre);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getTheatres = async (req, res) => {
    try {
        const theatres = await Theatre.find();
        res.json(theatres);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteTheatre = async (req, res) => {
    try {
        await Theatre.findByIdAndDelete(req.params.id);
        res.json({ message: 'Theatre deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
