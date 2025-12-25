import axios from 'axios';
import * as cheerio from 'cheerio';

// search using DuckDuckGo HTML (more scrape-friendly than Google)
export async function searchGoogle(query) {
    try {
        const searchQuery = encodeURIComponent(`${query} blog article guide`);
        const url = `https://html.duckduckgo.com/html/?q=${searchQuery}`;

        const response = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml',
                'Accept-Language': 'en-US,en;q=0.9'
            },
            timeout: 15000
        });

        const $ = cheerio.load(response.data);
        const results = [];

        // DuckDuckGo HTML results
        $('.result').each((_, element) => {
            if (results.length >= 4) return;

            const titleEl = $(element).find('.result__title a');
            const title = titleEl.text().trim();
            let link = titleEl.attr('href');

            if (!link || !title) return;

            // DuckDuckGo wraps links in redirect, extract actual URL
            if (link.includes('uddg=')) {
                const match = link.match(/uddg=([^&]+)/);
                if (match) link = decodeURIComponent(match[1]);
            }

            // skip beyondchats and non-http
            if (!link.startsWith('http')) return;
            if (link.includes('beyondchats.com')) return;
            if (link.includes('duckduckgo.com')) return;

            results.push({ title, link });
        });

        if (results.length >= 2) {
            console.log(`   Found ${results.length} results from DuckDuckGo`);
            return results.slice(0, 2);
        }

        // fallback to curated results if search fails
        console.log('   Using curated article sources...');
        return getCuratedResults(query);

    } catch (error) {
        console.error('   Search error:', error.message);
        console.log('   Using curated article sources...');
        return getCuratedResults(query);
    }
}

// curated high-quality sources for chatbot topics (scrape-friendly sites)
function getCuratedResults(query) {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('lead') || lowerQuery.includes('generation')) {
        return [
            { title: 'Chatbot Lead Generation Guide', link: 'https://www.chatbot.com/blog/chatbot-lead-generation/' },
            { title: 'How Chatbots Generate Leads', link: 'https://blog.hubspot.com/marketing/chatbot-marketing' }
        ];
    }
    
    if (lowerQuery.includes('small business')) {
        return [
            { title: 'Chatbots for Small Business', link: 'https://www.chatbot.com/blog/chatbots-for-small-business/' },
            { title: 'Small Business Chatbot Guide', link: 'https://www.tidio.com/blog/chatbots-for-business/' }
        ];
    }
    
    if (lowerQuery.includes('virtual assistant')) {
        return [
            { title: 'Virtual Assistants Explained', link: 'https://www.ibm.com/topics/virtual-agent' },
            { title: 'AI Virtual Assistants for Business', link: 'https://www.tidio.com/blog/virtual-assistant/' }
        ];
    }
    
    if (lowerQuery.includes('customer') || lowerQuery.includes('live')) {
        return [
            { title: 'Live Chat and Chatbots', link: 'https://www.tidio.com/blog/live-chat-vs-chatbot/' },
            { title: 'Customer Service Chatbots', link: 'https://www.chatbot.com/blog/customer-service-chatbot/' }
        ];
    }
    
    // default - beginner/intro chatbot articles
    return [
        { title: 'What is a Chatbot - Complete Guide', link: 'https://www.ibm.com/topics/chatbots' },
        { title: 'Chatbot Guide for Beginners', link: 'https://www.tidio.com/blog/what-is-a-chatbot/' }
    ];
}
