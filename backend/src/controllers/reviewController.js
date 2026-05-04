const aiReviewService = require('../services/aiReviewService');

const getReview = async (req, res) => {
    try {
        const { diff, language } = req.body;

        if (!diff) {
            return res.status(400).json({ error: 'Diff is required' });
        }

        const review = await aiReviewService.analyzeDiff(diff, language || 'Unknown');
        
        // Here we could save to DB if configured
        
        res.json(review);
    } catch (error) {
        console.error('Controller Error:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getReview };
