// frontend/src/services/aiService.js
import API_BASE_URL from './api';

const aiService = {
  /**
   * Sends a user prompt to the backend AI endpoint and gets a response.
   * @param {string} prompt - The user's message.
   * @returns {Promise<string>} The AI's response.
   */
  async getAiResponse(prompt) {
    try {
      const response = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get AI response from backend.');
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error in frontend aiService.getAiResponse:', error);
      throw error;
    }
  },
};

export default aiService;
