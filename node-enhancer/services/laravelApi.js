import axios from 'axios';

const API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000/api';

// fetch the most recent original article from our api
export async function fetchLatestArticle() {
    const response = await axios.get(`${API_URL}/articles/latest`);
    
    if (!response.data.success) {
        throw new Error('Failed to fetch latest article');
    }
    
    return response.data.data;
}

// publish the enhanced article back to the api
export async function publishEnhancedArticle(articleData) {
    const response = await axios.post(`${API_URL}/articles`, articleData, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    
    if (!response.data.success) {
        throw new Error('Failed to publish enhanced article');
    }
    
    return response.data.data;
}

// helper to fetch any article by id
export async function fetchArticleById(id) {
    const response = await axios.get(`${API_URL}/articles/${id}`);
    
    if (!response.data.success) {
        throw new Error(`Failed to fetch article with id ${id}`);
    }
    
    return response.data.data;
}
