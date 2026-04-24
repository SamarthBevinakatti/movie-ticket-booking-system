const express = require('express');
const router = express.Router();
const { addTheatre, getTheatres, deleteTheatre } = require('../controllers/theatreController');
const { adminAuth } = require('../middleware/auth');

router.get('/', getTheatres);
router.post('/', adminAuth, addTheatre);
router.delete('/:id', adminAuth, deleteTheatre);

module.exports = router;
