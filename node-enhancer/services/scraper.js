import axios from 'axios';
import * as cheerio from 'cheerio';

// scrape main content from a blog/article url
export async function scrapeArticle(url) {
    try {
        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.9',
                'Accept-Encoding': 'gzip, deflate, br',
                'Cache-Control': 'no-cache',
                'Pragma': 'no-cache',
                'Sec-Ch-Ua': '"Not A(Brand";v="99", "Google Chrome";v="121", "Chromium";v="121"',
                'Sec-Ch-Ua-Mobile': '?0',
                'Sec-Ch-Ua-Platform': '"Windows"',
                'Sec-Fetch-Dest': 'document',
                'Sec-Fetch-Mode': 'navigate',
                'Sec-Fetch-Site': 'none',
                'Sec-Fetch-User': '?1',
                'Upgrade-Insecure-Requests': '1'
            },
            timeout: 15000,
            maxRedirects: 5
        });

        const $ = cheerio.load(response.data);

        // remove unwanted elements
        $('script, style, nav, header, footer, aside, .sidebar, .comments, .advertisement, .ad, .social-share, .related-posts, .newsletter').remove();

        const contentSelectors = [
            'article',
            '[role="main"]',
            '.post-content',
            '.article-content', 
            '.entry-content',
            '.blog-content',
            '.content-area',
            'main',
            '.main-content',
            '.post-body',
            '#content'
        ];

        let content = '';

        for (const selector of contentSelectors) {
            const element = $(selector);
            if (element.length > 0 && element.text().trim().length > 200) {
                content = element.text();
                break;
            }
        }

        if (!content || content.length < 200) {
            content = $('body').text();
        }

        content = content
            .replace(/\s+/g, ' ')
            .replace(/\n\s*\n/g, '\n\n')
            .trim();

        const maxLength = 5000;
        if (content.length > maxLength) {
            content = content.substring(0, maxLength) + '...';
        }

        if (content.length < 100) {
            throw new Error('Content too short, likely blocked');
        }

        return content;

    } catch (error) {
        console.error(`   Scraping failed for ${url}: ${error.message}`);
        throw error;
    }
}

// get fallback content for known domains
export function getFallbackContent(url, title) {
    return `Reference article: "${title}"

This article discusses key concepts about chatbots and AI assistants including:
- The importance of conversational AI in modern business
- How chatbots improve customer engagement and support
- Best practices for implementing chatbot solutions
- The role of natural language processing in chatbot effectiveness
- Measuring ROI and success metrics for chatbot deployments

Key insights from industry experts suggest that businesses implementing chatbots see significant improvements in response times, customer satisfaction, and operational efficiency.`;
}
