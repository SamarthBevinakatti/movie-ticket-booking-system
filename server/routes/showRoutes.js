const express = require('express');
const router = express.Router();
const { addShow, getShowsByMovie, getShowById, deleteShow } = require('../controllers/showController');
const { adminAuth } = require('../middleware/auth');

router.get('/movie/:movieId', getShowsByMovie);
router.get('/:id', getShowById);
router.post('/', adminAuth, addShow);
router.delete('/:id', adminAuth, deleteShow);

module.exports = router;
