import OpenAI from 'openai';
import { config } from '../config.js';

const openai = new OpenAI({ apiKey: config.openaiApiKey });

export const suggestCategory = async (title) => {
    try {
        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            return 'Uncategorized';
        }

        const prompt = `Suggest a single simple category for this expense title: "${title}". You must respond with one or two words only (e.g., Travel, Software, Food, Office).`;

        const response = await openai.responses.create({
            instructions:  "You are a helpful assistant that categorizes expenses.",
            model: 'gpt-4o-mini',
            input: prompt,
            temperature: 0.3,
            max_output_tokens: 16,
        });

        console.log("Project categorized as: ", response.output_text);
        return response.output_text?.trim() || 'Uncategorized';
    } catch (err) {
        console.error("An error occurred while categorizing projects.");
        console.error(err);
        return 'Uncategorized';
    }
};
