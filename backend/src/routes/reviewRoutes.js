const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

router.post('/review', reviewController.getReview);

module.exports = router;
