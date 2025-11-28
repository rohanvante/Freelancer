
// backend/src/services/aiService.js

/**
 * Calls the Gemini API to generate text based on a given prompt.
 * @param {string} prompt - The user's query or prompt for the AI.
 * @returns {Promise<string>} The AI's generated response text.
 */
const generateAiResponse = async (prompt) => {
    let chatHistory = [];
    chatHistory.push({ role: "user", parts: [{ text: prompt }] });

    const payload = { contents: chatHistory };
    // Read the API key from environment variables
    const apiKey = process.env.GEMINI_API_KEY; 
    
    if (!apiKey) {
        throw new Error("Gemini API Key is not configured in environment variables.");
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Gemini API error response:', errorData);
            // Provide more specific error if possible
            if (response.status === 401 || response.status === 403) {
                throw new Error("Authentication failed with Gemini API. Check your API key.");
            }
            throw new Error(`Gemini API request failed with status ${response.status}: ${JSON.stringify(errorData)}`);
        }

        const result = await response.json();

        if (result.candidates && result.candidates.length > 0 &&
            result.candidates[0].content && result.candidates[0].content.parts &&
            result.candidates[0].content.parts.length > 0) {
            return result.candidates[0].content.parts[0].text;
        } else {
            console.warn('Gemini API response structure unexpected:', result);
            return "I'm sorry, I couldn't generate a response. The AI model returned an unexpected format.";
        }
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        throw new Error(`Failed to communicate with AI: ${error.message}`);
    }
};

module.exports = {
    generateAiResponse
};
