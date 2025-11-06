// Advanced Features Configuration for GrowSmart

// API Keys and Configuration
const CONFIG = {
    // Google Gemini AI
    GEMINI_API_KEY: 'AIzaSyBaPW9f5Xpy3fh8YODCMQKQbNW99jKNjFQ',
    GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent',
    
    // Weather API (OpenWeatherMap - Free tier)
    // Get your free API key from: https://openweathermap.org/api
    WEATHER_API_KEY: 'YOUR_OPENWEATHER_API_KEY', // Replace with your key
    WEATHER_API_URL: 'https://api.openweathermap.org/data/2.5',
    
    // Agriculture APIs
    // USDA Plant Database
    USDA_API_KEY: 'YOUR_USDA_API_KEY', // Optional - for plant database
    
    // News API for agricultural news (Free tier)
    // Get from: https://newsapi.org/
    NEWS_API_KEY: 'YOUR_NEWS_API_KEY', // Replace with your key
    NEWS_API_URL: 'https://newsapi.org/v2',
    
    // Market Prices API (placeholder - can use government APIs)
    MARKET_API_URL: 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070',
    
    // Feature Flags
    FEATURES: {
        WEATHER_INTEGRATION: true,
        VOICE_COMMANDS: true,
        PEST_DETECTION: true,
        SOIL_ANALYSIS: true,
        GROWTH_TRACKING: true,
        COMMUNITY_FORUM: true,
        EXPERT_CONSULTATION: true,
        MARKET_PRICES: true,
        NEWS_FEED: true,
        ANALYTICS_DASHBOARD: true,
        PDF_EXPORT: true,
        SOCIAL_SHARING: true,
        MULTI_IMAGE_COMPARE: true,
        OFFLINE_MODEL: false // Future: TensorFlow.js
    },
    
    // App Settings
    MAX_HISTORY: 100,
    MAX_UPLOAD_SIZE: 10 * 1024 * 1024, // 10MB
    SUPPORTED_FORMATS: ['image/jpeg', 'image/png', 'image/webp'],
    GEOLOCATION_TIMEOUT: 10000,
    
    // Gemini Advanced Prompts
    PROMPTS: {
        DISEASE_DETECTION: `You are an expert agricultural pathologist. Analyze this crop image and provide:
1. Disease Name (or "Healthy" if no disease)
2. Confidence Level (percentage)
3. Affected Crop Type
4. Disease Severity (Low/Medium/High/Critical)
5. Detailed Symptoms Description
6. Causes and Contributing Factors
7. Treatment Plan (Immediate + Long-term)
8. Organic Treatment Options
9. Chemical Treatment Options (with safety precautions)
10. Prevention Strategies
11. Expected Recovery Time
12. Economic Impact Assessment
13. Similar Diseases to Rule Out
14. Recommended Follow-up Actions
Respond in JSON format for easy parsing.`,

        PEST_DETECTION: `You are an expert entomologist specializing in agricultural pests. Analyze this image for pest infestations and provide:
1. Pest Identification
2. Pest Type (Insect/Mite/Nematode/etc)
3. Infestation Level
4. Damage Assessment
5. Life Cycle Stage
6. Treatment Recommendations
7. Natural Predators
8. Prevention Methods
Respond in JSON format.`,

        SOIL_HEALTH: `Analyze this soil image and provide:
1. Soil Type
2. Texture Assessment
3. Moisture Level
4. Nutrient Deficiencies (visible signs)
5. pH Level Estimate
6. Organic Matter Content
7. Recommendations for Improvement
Respond in JSON format.`,

        GROWTH_ANALYSIS: `Compare these plant images over time and analyze:
1. Growth Rate
2. Health Status
3. Development Stage
4. Anomalies or Issues
5. Nutritional Status
6. Predictions for Next Stage
7. Recommendations
Respond in JSON format.`
    }
};

// Export configuration
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
