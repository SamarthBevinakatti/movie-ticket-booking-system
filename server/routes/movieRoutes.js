const express = require('express');
const router = express.Router();
const { addMovie, getMovies, getMovieById, updateMovie, deleteMovie } = require('../controllers/movieController');
const { adminAuth } = require('../middleware/auth');

router.get('/', getMovies);
router.get('/:id', getMovieById);
router.post('/', adminAuth, addMovie);
router.put('/:id', adminAuth, updateMovie);
router.delete('/:id', adminAuth, deleteMovie);

module.exports = router;
