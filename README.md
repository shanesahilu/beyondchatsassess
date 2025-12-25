# BeyondChats Article Enhancement System

A full-stack application that scrapes articles from BeyondChats, stores them in a Laravel API, enhances them using AI (Google Gemini), and displays them in a React frontend.

## 🔗 Live Demo

**Frontend:** [https://frontendforchat.vercel.app/](https://frontendforchat.vercel.app/)

**API:** [https://laravelforchat.onrender.com](https://laravelforchat.onrender.com)

> ⚠️ **Note:** The API is hosted on Render's free tier, so initial requests may take 30-60 seconds to wake up the server.

> 🔑 **API Key:** The Gemini API key is included in the `.env` file for ease of testing.

---

## 📊 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        BeyondChats Article Enhancement System                │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────────┐     ┌─────────────────────────────┐
│   PHASE 1    │     │     PHASE 2      │     │          PHASE 3            │
│  Laravel API │     │  Node Enhancer   │     │      React Frontend         │
└──────────────┘     └──────────────────┘     └─────────────────────────────┘
       │                     │                            │
       ▼                     ▼                            ▼
┌──────────────┐     ┌──────────────────┐     ┌─────────────────────────────┐
│   SQLite     │◄────│  1. Fetch latest │     │  Display articles with      │
│   Database   │     │     article      │     │  filter tabs:               │
│              │     │                  │     │  • All Articles             │
│  • Articles  │     │  2. Search       │     │  • Original                 │
│  • Enhanced  │     │     DuckDuckGo   │     │  • AI Enhanced              │
│    versions  │     │                  │     │                             │
└──────────────┘     │  3. Scrape top 2 │     │  Shows:                     │
       ▲             │     results      │     │  • Article content          │
       │             │                  │     │  • Author & date            │
       │             │  4. Enhance with │     │  • Source links             │
       │             │     Gemini AI    │     │  • References               │
       │             │                  │     └─────────────────────────────┘
       │             │  5. Publish back │                   │
       │             │     to API       │                   │
       │             └────────┬─────────┘                   │
       │                      │                             │
       └──────────────────────┴─────────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   Google Gemini   │
                    │   (LLM API)       │
                    └───────────────────┘
```

---

## 🔄 Data Flow

```
1. SCRAPING & STORAGE
   BeyondChats Blog → Manual Scrape → Laravel API → SQLite DB

2. ENHANCEMENT PROCESS
   Laravel API (latest article)
        ↓
   Node.js Enhancer
        ↓
   DuckDuckGo Search (find similar articles)
        ↓
   Web Scraper (extract content from top 2 results)
        ↓
   Google Gemini AI (enhance original article)
        ↓
   Laravel API (store enhanced version with references)

3. DISPLAY
   React Frontend → Laravel API → Display original + enhanced articles
```

---

## 🛠️ Local Setup Instructions

### Prerequisites
- PHP 8.2+ with SQLite extension
- Composer
- Node.js 18+
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/beyondchats.git
cd beyondchats
```

### 2. Setup Laravel API
```bash
cd laravel-api

# Install dependencies
composer install

# Create database
touch database/database.sqlite

# Run migrations and seed data
php artisan migrate --seed

# Start server
php artisan serve
```
API will be available at `http://localhost:8000`

### 3. Setup Node.js Enhancer
```bash
cd node-enhancer

# Install dependencies
npm install

# The .env file is already configured with API key
# Run the enhancer
npm start
```

### 4. Setup React Frontend
```bash
cd react-frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```
Frontend will be available at `http://localhost:3000`

---

## 📁 Project Structure

```
beyondchats/
├── laravel-api/          # Phase 1: REST API
│   ├── app/
│   │   ├── Http/Controllers/ArticleController.php
│   │   └── Models/Article.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/ArticleSeeder.php
│   ├── routes/api.php
│   └── Dockerfile
│
├── node-enhancer/        # Phase 2: AI Enhancement Script
│   ├── index.js
│   ├── services/
│   │   ├── googleSearch.js    # DuckDuckGo search
│   │   ├── scraper.js         # Web content scraper
│   │   ├── llmService.js      # Gemini AI integration
│   │   └── laravelApi.js      # API client
│   └── .env
│
└── react-frontend/       # Phase 3: React UI
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── ArticleList.jsx
    │   │   ├── ArticleDetail.jsx
    │   │   └── Header.jsx
    │   └── styles.css
    └── vite.config.js
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/articles` | List all articles |
| GET | `/api/articles/latest` | Get latest original article |
| GET | `/api/articles/{id}` | Get single article |
| POST | `/api/articles` | Create new article |
| PUT | `/api/articles/{id}` | Update article |
| DELETE | `/api/articles/{id}` | Delete article |
| GET | `/api/health` | Health check |

---

## 🚀 Deployment

- **Frontend:** Vercel (auto-deploys from GitHub)
- **Backend:** Render.com with Docker (free tier)

---

## 🧪 Testing the Enhancement

1. Make sure Laravel API is running locally
2. Run the Node.js enhancer:
   ```bash
   cd node-enhancer
   npm start
   ```
3. The script will:
   - Fetch the latest article
   - Search for similar articles
   - Scrape content from top results
   - Enhance using Gemini AI
   - Publish the enhanced version

4. Check the frontend to see both original and enhanced versions

---

## 📝 Technologies Used

- **Backend:** Laravel 10, PHP 8.2, SQLite
- **Enhancement:** Node.js, Google Gemini AI, Cheerio (scraping)
- **Frontend:** React 18, Vite
- **Deployment:** Vercel, Render.com, Docker
