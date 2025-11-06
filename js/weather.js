// Weather Integration for GrowSmart
// Provides weather-based disease risk assessment

class WeatherService {
    constructor() {
        this.apiKey = CONFIG.WEATHER_API_KEY;
        this.apiUrl = CONFIG.WEATHER_API_URL;
        this.currentLocation = null;
        this.currentWeather = null;
        this.forecast = null;
    }

    // Get user location
    async getUserLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation not supported'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.currentLocation = {
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    };
                    resolve(this.currentLocation);
                },
                (error) => reject(error),
                { timeout: CONFIG.GEOLOCATION_TIMEOUT }
            );
        });
    }

    // Fetch current weather
    async getCurrentWeather(lat, lon) {
        try {
            const response = await fetch(
                `${this.apiUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
            );
            
            if (!response.ok) throw new Error('Weather API error');
            
            this.currentWeather = await response.json();
            return this.formatWeatherData(this.currentWeather);
        } catch (error) {
            console.error('Weather fetch error:', error);
            return this.getMockWeather();
        }
    }

    // Fetch weather forecast
    async getForecast(lat, lon) {
        try {
            const response = await fetch(
                `${this.apiUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
            );
            
            if (!response.ok) throw new Error('Forecast API error');
            
            this.forecast = await response.json();
            return this.formatForecastData(this.forecast);
        } catch (error) {
            console.error('Forecast fetch error:', error);
            return this.getMockForecast();
        }
    }

    // Format weather data
    formatWeatherData(data) {
        return {
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: data.wind.speed,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            location: data.name,
            country: data.sys.country,
            sunrise: new Date(data.sys.sunrise * 1000),
            sunset: new Date(data.sys.sunset * 1000),
            visibility: data.visibility / 1000, // km
            cloudiness: data.clouds.all
        };
    }

    // Format forecast data
    formatForecastData(data) {
        const daily = {};
        
        data.list.forEach(item => {
            const date = new Date(item.dt * 1000).toLocaleDateString();
            if (!daily[date]) {
                daily[date] = {
                    date: new Date(item.dt * 1000),
                    temps: [],
                    humidity: [],
                    rain: [],
                    description: item.weather[0].description,
                    icon: item.weather[0].icon
                };
            }
            daily[date].temps.push(item.main.temp);
            daily[date].humidity.push(item.main.humidity);
            if (item.rain) daily[date].rain.push(item.rain['3h'] || 0);
        });

        return Object.values(daily).map(day => ({
            date: day.date,
            tempMin: Math.round(Math.min(...day.temps)),
            tempMax: Math.round(Math.max(...day.temps)),
            avgHumidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
            totalRain: day.rain.reduce((a, b) => a + b, 0),
            description: day.description,
            icon: day.icon
        })).slice(0, 5); // 5-day forecast
    }

    // Disease risk assessment based on weather
    assessDiseaseRisk(weather, forecast) {
        const risks = [];
        
        // High humidity + moderate temp = fungal disease risk
        if (weather.humidity > 80 && weather.temperature > 20 && weather.temperature < 30) {
            risks.push({
                type: 'Fungal Diseases',
                level: 'High',
                reason: 'High humidity and moderate temperature favor fungal growth',
                recommendations: [
                    'Increase spacing between plants for better air circulation',
                    'Apply preventive fungicides',
                    'Avoid overhead irrigation',
                    'Monitor crops closely for early symptoms'
                ]
            });
        }

        // Recent rain + humidity = bacterial disease risk
        if (weather.humidity > 70 && forecast.some(day => day.totalRain > 5)) {
            risks.push({
                type: 'Bacterial Diseases',
                level: 'Moderate',
                reason: 'Wet conditions and high humidity promote bacterial infections',
                recommendations: [
                    'Ensure proper drainage',
                    'Avoid working with plants when wet',
                    'Apply copper-based bactericides if needed',
                    'Remove and destroy infected plants'
                ]
            });
        }

        // High temperature = pest activity
        if (weather.temperature > 30) {
            risks.push({
                type: 'Increased Pest Activity',
                level: 'Moderate',
                reason: 'High temperatures accelerate pest reproduction',
                recommendations: [
                    'Monitor for pest infestations',
                    'Use pheromone traps',
                    'Apply neem oil or other organic pesticides',
                    'Encourage beneficial insects'
                ]
            });
        }

        // Low humidity = spider mites risk
        if (weather.humidity < 40 && weather.temperature > 25) {
            risks.push({
                type: 'Spider Mites',
                level: 'Moderate',
                reason: 'Hot, dry conditions favor spider mite populations',
                recommendations: [
                    'Increase humidity around plants',
                    'Regular water spraying on leaves',
                    'Check undersides of leaves',
                    'Use miticides if infestation detected'
                ]
            });
        }

        // Frost risk
        if (weather.temperature < 5) {
            risks.push({
                type: 'Frost Damage',
                level: 'High',
                reason: 'Low temperatures can damage sensitive crops',
                recommendations: [
                    'Cover sensitive plants',
                    'Use frost cloths or row covers',
                    'Water plants before frost',
                    'Harvest mature crops before frost'
                ]
            });
        }

        return risks.length > 0 ? risks : [{
            type: 'Low Risk',
            level: 'Low',
            reason: 'Current weather conditions are generally favorable',
            recommendations: ['Continue regular crop monitoring', 'Maintain good agricultural practices']
        }];
    }

    // Mock weather for demo/offline
    getMockWeather() {
        return {
            temperature: 28,
            feelsLike: 30,
            humidity: 65,
            pressure: 1013,
            windSpeed: 3.5,
            description: 'partly cloudy',
            icon: '02d',
            location: 'Your Location',
            country: 'IN',
            sunrise: new Date(),
            sunset: new Date(),
            visibility: 10,
            cloudiness: 40
        };
    }

    // Mock forecast
    getMockForecast() {
        const days = [];
        for (let i = 0; i < 5; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            days.push({
                date: date,
                tempMin: 22 + Math.random() * 3,
                tempMax: 30 + Math.random() * 5,
                avgHumidity: 60 + Math.random() * 20,
                totalRain: Math.random() * 10,
                description: 'partly cloudy',
                icon: '02d'
            });
        }
        return days;
    }
}

// Initialize weather service
const weatherService = new WeatherService();

// Export
window.weatherService = weatherService;
