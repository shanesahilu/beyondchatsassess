import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// use gemini to enhance the article based on scraped reference articles
export async function enhanceArticle(originalArticle, referenceArticles) {
    if (!process.env.GEMINI_API_KEY) {
        console.log('   ⚠️ Gemini API key not configured, using mock enhancement');
        return getMockEnhancedContent(originalArticle, referenceArticles);
    }

    const prompt = buildPrompt(originalArticle, referenceArticles);

    // try different models in order of preference
    const models = ['gemini-1.5-flash', 'gemini-1.5-pro', 'gemini-pro'];
    
    for (const modelName of models) {
        try {
            console.log(`   Trying ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            
            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                    maxOutputTokens: 3000,
                    temperature: 0.7
                }
            });

            let enhancedContent = result.response.text();
            enhancedContent += buildReferencesSection(referenceArticles);

            return enhancedContent;

        } catch (error) {
            console.log(`   ${modelName} failed: ${error.message.substring(0, 50)}...`);
            
            // if rate limited, wait and retry
            if (error.message.includes('429') || error.message.includes('quota')) {
                console.log('   Waiting 20 seconds before trying next model...');
                await new Promise(r => setTimeout(r, 20000));
            }
        }
    }
    
    // all models failed, use mock
    console.log('   ⚠️ All models failed, using mock enhancement');
    return getMockEnhancedContent(originalArticle, referenceArticles);
}

function buildPrompt(originalArticle, referenceArticles) {
    let prompt = `You are an expert content writer and SEO specialist. Enhance the following article to make it more engaging, comprehensive, and SEO-friendly while maintaining accuracy.

ORIGINAL ARTICLE:
Title: ${originalArticle.title}

Content:
${originalArticle.content}

---

TOP-RANKING REFERENCE ARTICLES (use their style and structure as inspiration):

`;

    referenceArticles.forEach((article, index) => {
        prompt += `
REFERENCE ${index + 1}:
Title: ${article.title}
URL: ${article.url}
Content:
${article.content.substring(0, 2000)}...

`;
    });

    prompt += `
---

Enhance the original article by:
1. Improving structure and flow
2. Adding subheadings (use ## for h2, ### for h3)
3. Making it more engaging and readable
4. Incorporating best practices from reference articles
5. Keeping facts accurate
6. Using natural keyword placement for SEO
7. Adding bullet points or lists where helpful

Rules:
- Keep similar length or slightly longer
- Don't copy from references directly
- Professional but conversational tone
- Output only the enhanced article content
`;

    return prompt;
}

function buildReferencesSection(referenceArticles) {
    let references = '\n\n---\n\n## References\n\n';
    references += 'This article was enhanced using insights from:\n\n';

    referenceArticles.forEach((article, index) => {
        references += `${index + 1}. [${article.title}](${article.url})\n`;
    });

    return references;
}

function getMockEnhancedContent(originalArticle, referenceArticles) {
    const mockContent = `# ${originalArticle.title}

*Enhanced version with improved structure and SEO optimization*

${originalArticle.content}

## Key Takeaways

- Chatbots are transforming how businesses interact with customers
- AI-powered solutions provide 24/7 availability and instant responses
- Proper implementation requires understanding user needs

`;

    return mockContent + buildReferencesSection(referenceArticles);
}
