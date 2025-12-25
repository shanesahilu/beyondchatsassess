# Article Enhancer

Node.js script that fetches articles from the Laravel API, searches Google for similar content, scrapes top-ranking articles, and uses Google Gemini to enhance the original article.

## How It Works

1. Fetches the latest original article from Laravel API
2. Searches Google for similar articles/blogs
3. Scrapes content from top 2 search results
4. Sends everything to Google Gemini to enhance the article
5. Publishes the enhanced version back to Laravel API with references

## Setup

```bash
cd node-enhancer
npm install
# edit .env with your API keys
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| LARAVEL_API_URL | URL to Laravel API (default: http://localhost:8000/api) |
| GEMINI_API_KEY | Your Google Gemini API key |
| GOOGLE_API_KEY | Google Custom Search API key |
| GOOGLE_SEARCH_ENGINE_ID | Google Custom Search Engine ID |

## Getting API Keys

### Google Gemini
1. Go to https://aistudio.google.com/apikey
2. Create an API key (free tier available)

### Google Custom Search
1. Go to https://developers.google.com/custom-search/v1/introduction
2. Create a project and enable Custom Search API
3. Create a Programmable Search Engine at https://programmablesearchengine.google.com
4. Get your API key and Search Engine ID

## Running

```bash
# make sure laravel api is running first
npm start
```

## Testing Without API Keys

The script includes mock data fallbacks for testing without real API keys.
