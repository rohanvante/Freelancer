// backend/src/controllers/aiController.js
const aiService = require('../services/aiService');

const aiController = {
    /**
     * Handles requests to generate AI responses.
     * Expects a JSON body with a 'prompt' field.
     */
    async chat(req, res) {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ success: false, message: 'Prompt is required.' });
        }

        try {
            const aiResponse = await aiService.generateAiResponse(prompt);
            res.status(200).json({ success: true, response: aiResponse });
        } catch (error) {
            console.error('Error in aiController.chat:', error);
            res.status(500).json({ success: false, message: 'Failed to get AI response.', error: error.message });
        }
    }
};

module.exports = aiController;
