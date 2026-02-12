/**
 * Weather Dashboard Main Application
 * Handles UI interactions and application logic
 */

// DOM Elements
const searchInput = document.getElementById('search-city');
const searchButton = document.getElementById('search-button');
const clearHistoryButton = document.getElementById('clear-history');
const historyList = document.getElementById('history-list');
const currentWeatherSection = document.getElementById('current-weather');
const forecastSection = document.getElementById('forecast-section');
const loadingSpinner = document.getElementById('loading-spinner');
const errorMessage = document.getElementById('error-message');

// State
let currentCity = '';
let temperatureUnit = 'fahrenheit';

/**
 * Initialize the application
 */
async function init() {
    try {
        // Load user preferences
        temperatureUnit = getTemperatureUnit();
        
        // Load search history
        loadSearchHistory();
        
        // Load last searched city
        const lastCity = getLastCity();
        if (lastCity) {
            await searchWeather(lastCity);
        }
        
        // Add event listeners
        attachEventListeners();
    } catch (error) {
        console.error('Error initializing app:', error);
        showError('Failed to initialize application');
    }
}

/**
 * Attach event listeners
 */
function attachEventListeners() {
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    clearHistoryButton.addEventListener('click', handleClearHistory);
    historyList.addEventListener('click', handleHistoryClick);
}

/**
 * Handle search button click
 */
async function handleSearch() {
    const city = searchInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    await searchWeather(city);
    searchInput.value = '';
}

/**
 * Search weather for a city
 * @param {string} city - City name
 */
async function searchWeather(city) {
    try {
        showLoading();
        hideError();
        
        // Fetch weather data
        const weatherData = await getCompleteWeatherData(city);
        
        // Save to history
        saveCityToHistory(city);
        currentCity = city;
        
        // Update UI
        displayCurrentWeather(weatherData.current, weatherData.uvIndex);
        displayForecast(weatherData.forecast);
        loadSearchHistory();
        
        hideLoading();
    } catch (error) {
        console.error('Error searching weather:', error);
        hideLoading();
        showError(error.message || 'Failed to fetch weather data. Please try again.');
    }
}

/**
 * Display current weather data
 * @param {Object} data - Current weather data
 * @param {Object} uvData - UV index data
 */
function displayCurrentWeather(data, uvData) {
    const date = new Date(data.dt * 1000).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    const temp = convertTemperature(data.main.temp);
    const feelsLike = convertTemperature(data.main.feels_like);
    const uvValue = uvData.value;
    const uvClass = getUVIndexClass(uvValue);
    
    currentWeatherSection.innerHTML = `
        <div class="weather-card">
            <div class="weather-header">
                <h2>${data.name}, ${data.sys.country}</h2>
                <p class="date">${date}</p>
            </div>
            <div class="weather-main">
                <img src="${iconUrl}" alt="${data.weather[0].description}" class="weather-icon">
                <div class="temperature">
                    <span class="temp-value">${temp}</span>
                    <span class="temp-unit">&deg;${temperatureUnit === 'celsius' ? 'C' : 'F'}</span>
                </div>
                <p class="weather-description">${capitalizeWords(data.weather[0].description)}</p>
            </div>
            <div class="weather-details">
                <div class="detail-item">
                    <i class="fa fa-thermometer-half" aria-hidden="true"></i>
                    <span>Feels Like: <strong>${feelsLike}&deg;${temperatureUnit === 'celsius' ? 'C' : 'F'}</strong></span>
                </div>
                <div class="detail-item">
                    <i class="fa fa-tint" aria-hidden="true"></i>
                    <span>Humidity: <strong>${data.main.humidity}%</strong></span>
                </div>
                <div class="detail-item">
                    <i class="fa fa-wind" aria-hidden="true"></i>
                    <span>Wind Speed: <strong>${convertWindSpeed(data.wind.speed)} mph</strong></span>
                </div>
                <div class="detail-item">
                    <i class="fa fa-sun-o" aria-hidden="true"></i>
                    <span>UV Index: <span class="uv-badge ${uvClass}">${uvValue.toFixed(1)}</span></span>
                </div>
            </div>
        </div>
    `;
    
    currentWeatherSection.setAttribute('aria-live', 'polite');
}

/**
 * Display 5-day forecast
 * @param {Object} data - Forecast data
 */
function displayForecast(data) {
    const forecastHTML = data.list
        .filter((item, index) => index % 8 === 0)
        .slice(0, 5)
        .map(item => {
            const date = new Date(item.dt * 1000).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
            });
            const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;
            const temp = convertTemperature(item.main.temp);
            
            return `
                <div class="forecast-card">
                    <h4>${date}</h4>
                    <img src="${iconUrl}" alt="${item.weather[0].description}" class="forecast-icon">
                    <p class="forecast-temp">${temp}&deg;${temperatureUnit === 'celsius' ? 'C' : 'F'}</p>
                    <p class="forecast-description">${capitalizeWords(item.weather[0].description)}</p>
                    <div class="forecast-details">
                        <span><i class="fa fa-tint" aria-hidden="true"></i> ${item.main.humidity}%</span>
                        <span><i class="fa fa-wind" aria-hidden="true"></i> ${convertWindSpeed(item.wind.speed)} mph</span>
                    </div>
                </div>
            `;
        })
        .join('');
    
    forecastSection.innerHTML = `
        <h3>5-Day Forecast</h3>
        <div class="forecast-grid">
            ${forecastHTML}
        </div>
    `;
    
    forecastSection.setAttribute('aria-live', 'polite');
}

/**
 * Load and display search history
 */
function loadSearchHistory() {
    const history = getSearchHistory();
    
    if (history.length === 0) {
        historyList.innerHTML = '<li class="empty-history">No search history</li>';
        return;
    }
    
    historyList.innerHTML = history
        .map(city => `
            <li class="history-item" data-city="${city}" role="button" tabindex="0">
                <i class="fa fa-map-marker" aria-hidden="true"></i>
                ${city}
            </li>
        `)
        .join('');
}

/**
 * Handle history item click
 * @param {Event} event - Click event
 */
async function handleHistoryClick(event) {
    const historyItem = event.target.closest('.history-item');
    if (historyItem) {
        const city = historyItem.dataset.city;
        await searchWeather(city);
    }
}

/**
 * Handle clear history button click
 */
function handleClearHistory() {
    if (confirm('Are you sure you want to clear search history?')) {
        clearSearchHistory();
        loadSearchHistory();
        currentWeatherSection.innerHTML = '<p class="no-data">Search for a city to view weather</p>';
        forecastSection.innerHTML = '';
    }
}

/**
 * Show loading spinner
 */
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    searchButton.disabled = true;
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loadingSpinner.classList.add('hidden');
    searchButton.disabled = false;
}

/**
 * Show error message
 * @param {string} message - Error message
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    errorMessage.setAttribute('role', 'alert');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.classList.add('hidden');
    errorMessage.removeAttribute('role');
}

/**
 * Convert temperature based on user preference
 * @param {number} celsius - Temperature in Celsius
 * @returns {number} Converted temperature
 */
function convertTemperature(celsius) {
    if (temperatureUnit === 'fahrenheit') {
        return Math.round((celsius * 9/5) + 32);
    }
    return Math.round(celsius);
}

/**
 * Convert wind speed from m/s to mph
 * @param {number} mps - Wind speed in m/s
 * @returns {number} Wind speed in mph
 */
function convertWindSpeed(mps) {
    return (mps * 2.237).toFixed(1);
}

/**
 * Get UV index class for styling
 * @param {number} uvValue - UV index value
 * @returns {string} CSS class name
 */
function getUVIndexClass(uvValue) {
    if (uvValue <= 2) return 'uv-low';
    if (uvValue <= 5) return 'uv-moderate';
    if (uvValue <= 7) return 'uv-high';
    if (uvValue <= 10) return 'uv-very-high';
    return 'uv-extreme';
}

/**
 * Capitalize first letter of each word
 * @param {string} str - Input string
 * @returns {string} Capitalized string
 */
function capitalizeWords(str) {
    return str.replace(/\b\w/g, char => char.toUpperCase());
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
