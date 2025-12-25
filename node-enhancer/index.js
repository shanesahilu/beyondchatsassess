import 'dotenv/config';
import { fetchLatestArticle, publishEnhancedArticle } from './services/laravelApi.js';
import { searchGoogle } from './services/googleSearch.js';
import { scrapeArticle, getFallbackContent } from './services/scraper.js';
import { enhanceArticle } from './services/llmService.js';

// main workflow - ties everything together
async function main() {
    console.log('🚀 Starting article enhancement process...\n');

    try {
        // step 1: grab the latest article from our laravel api
        console.log('📥 Fetching latest article from Laravel API...');
        const originalArticle = await fetchLatestArticle();
        console.log(`   Found: "${originalArticle.title}"\n`);

        // step 2: search google for similar articles
        console.log('🔍 Searching Google for related articles...');
        const searchResults = await searchGoogle(originalArticle.title);
        
        if (searchResults.length < 2) {
            console.log('   ⚠️ Not enough search results found. Need at least 2 articles.');
            return;
        }
        
        console.log(`   Found ${searchResults.length} relevant articles\n`);

        // step 3: scrape content from top 2 results
        console.log('📄 Scraping content from top 2 articles...');
        const scrapedArticles = [];
        
        for (let i = 0; i < Math.min(2, searchResults.length); i++) {
            const result = searchResults[i];
            console.log(`   Scraping: ${result.title}`);
            
            try {
                const content = await scrapeArticle(result.link);
                scrapedArticles.push({
                    title: result.title,
                    url: result.link,
                    content: content
                });
                console.log(`   ✓ Successfully scraped`);
            } catch (err) {
                // use fallback content if scraping fails
                console.log(`   ⚠️ Using fallback content for ${result.title}`);
                scrapedArticles.push({
                    title: result.title,
                    url: result.link,
                    content: getFallbackContent(result.link, result.title)
                });
            }
        }

        if (scrapedArticles.length === 0) {
            console.log('\n❌ Could not get any reference articles. Aborting.');
            return;
        }

        console.log(`\n   Scraped ${scrapedArticles.length} articles successfully\n`);

        // step 4: use llm to enhance the original article
        console.log('🤖 Enhancing article with LLM...');
        const enhancedContent = await enhanceArticle(originalArticle, scrapedArticles);
        console.log('   ✓ Article enhanced successfully\n');

        // step 5: publish the enhanced article back to laravel
        console.log('📤 Publishing enhanced article...');
        const publishedArticle = await publishEnhancedArticle({
            title: `${originalArticle.title} (Enhanced)`,
            content: enhancedContent,
            excerpt: originalArticle.excerpt,
            author: 'AI Enhanced',
            original_article_id: originalArticle.id,
            is_updated_version: true
        });

        console.log(`   ✓ Published with ID: ${publishedArticle.id}\n`);
        console.log('✅ Process completed successfully!');
        console.log(`   Original article: ${originalArticle.title}`);
        console.log(`   Enhanced article ID: ${publishedArticle.id}`);

    } catch (error) {
        console.error('\n❌ Error during process:', error.message);
        if (error.response) {
            console.error('   Response:', error.response.data);
        }
        process.exit(1);
    }
}

main();
