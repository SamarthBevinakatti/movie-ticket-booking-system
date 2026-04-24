const Show = require('../models/Show');

exports.addShow = async (req, res) => {
    try {
        const show = new Show(req.body);
        await show.save();
        res.status(201).json(show);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getShowsByMovie = async (req, res) => {
    try {
        const shows = await Show.find({ movieId: req.params.movieId }).populate('theatreId');
        res.json(shows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getShowById = async (req, res) => {
    try {
        const show = await Show.findById(req.params.id).populate('movieId').populate('theatreId');
        if (!show) return res.status(404).json({ message: 'Show not found' });
        res.json(show);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.deleteShow = async (req, res) => {
    try {
        await Show.findByIdAndDelete(req.params.id);
        res.json({ message: 'Show deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
