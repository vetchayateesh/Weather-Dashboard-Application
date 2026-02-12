/**
 * Weather API Module
 * Handles all API calls using async/await
 */

const API_KEY = 'a0aca8a89948154a4182dcecc780b513';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Fetch current weather data for a city
 * @param {string} city - City name
 * @returns {Promise<Object>} Weather data
 */
async function getCurrentWeather(city) {
    try {
        const response = await fetch(
            `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error(`City not found: ${city}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching current weather:', error);
        throw error;
    }
}

/**
 * Fetch 5-day weather forecast
 * @param {string} cityId - City ID
 * @returns {Promise<Object>} Forecast data
 */
async function getForecast(cityId) {
    try {
        const response = await fetch(
            `${BASE_URL}/forecast?id=${cityId}&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Failed to fetch forecast data');
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching forecast:', error);
        throw error;
    }
}

/**
 * Fetch UV Index data
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} UV Index data
 */
async function getUVIndex(lat, lon) {
    try {
        const response = await fetch(
            `${BASE_URL}/uvi?appid=${API_KEY}&lat=${lat}&lon=${lon}`
        );
        
        if (!response.ok) {
            throw new Error('Failed to fetch UV index');
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching UV index:', error);
        throw error;
    }
}

/**
 * Get complete weather data including current weather, forecast, and UV index
 * @param {string} city - City name
 * @returns {Promise<Object>} Complete weather data
 */
async function getCompleteWeatherData(city) {
    try {
        // Fetch current weather first
        const currentWeather = await getCurrentWeather(city);
        
        // Fetch forecast and UV index in parallel
        const [forecast, uvIndex] = await Promise.all([
            getForecast(currentWeather.id),
            getUVIndex(currentWeather.coord.lat, currentWeather.coord.lon)
        ]);
        
        return {
            current: currentWeather,
            forecast: forecast,
            uvIndex: uvIndex
        };
    } catch (error) {
        console.error('Error fetching complete weather data:', error);
        throw error;
    }
}
