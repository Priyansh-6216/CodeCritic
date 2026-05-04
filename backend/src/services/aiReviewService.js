const { OpenAI } = require('openai');
const { z } = require('zod');
const { REVIEW_PROMPT } = require('../prompts/reviewPrompt');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const IssueSchema = z.object({
    severity: z.enum(['Critical', 'High', 'Medium', 'Low']),
    category: z.enum(['Bug', 'Security', 'Performance', 'Code Quality', 'Testing']),
    file: z.string().optional(),
    line: z.union([z.string(), z.number()]).optional(),
    title: z.string(),
    description: z.string(),
    suggestion: z.string(),
    codeExample: z.string().optional(),
});

const ReviewSchema = z.object({
    summary: z.string(),
    riskScore: z.number().min(0).max(100),
    issues: z.array(IssueSchema),
    strengths: z.array(z.string()),
    finalRecommendation: z.enum(['Approve', 'Request Changes', 'Needs Review']),
});

async function analyzeDiff(diff, language) {
    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o', // Using gpt-4o for better reasoning
            messages: [
                { role: 'system', content: REVIEW_PROMPT },
                { role: 'user', content: `Language: ${language}\n\nDiff:\n${diff}` }
            ],
            response_format: { type: 'json_object' }
        });

        const rawReview = JSON.parse(response.choices[0].message.content);
        
        // Validate with Zod
        const validatedReview = ReviewSchema.parse(rawReview);
        return validatedReview;
    } catch (error) {
        console.error('Error in analyzeDiff:', error);
        throw new Error('Failed to analyze code diff: ' + error.message);
    }
}

module.exports = { analyzeDiff };
