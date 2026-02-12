/**
 * Local Storage Module
 * Handles all local storage operations for user preferences
 */

const STORAGE_KEYS = {
    SEARCH_HISTORY: 'weatherDashboard_searchHistory',
    LAST_CITY: 'weatherDashboard_lastCity',
    TEMPERATURE_UNIT: 'weatherDashboard_temperatureUnit',
    THEME: 'weatherDashboard_theme'
};

/**
 * Save city to search history
 * @param {string} city - City name to save
 */
function saveCityToHistory(city) {
    try {
        const cityName = city.trim().toUpperCase();
        if (!cityName) return;
        
        let history = getSearchHistory();
        
        // Remove duplicate if exists
        history = history.filter(c => c !== cityName);
        
        // Add to beginning of array
        history.unshift(cityName);
        
        // Keep only last 10 cities
        history = history.slice(0, 10);
        
        localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(history));
        localStorage.setItem(STORAGE_KEYS.LAST_CITY, cityName);
    } catch (error) {
        console.error('Error saving city to history:', error);
    }
}

/**
 * Get search history from local storage
 * @returns {Array<string>} Array of city names
 */
function getSearchHistory() {
    try {
        const history = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
        return history ? JSON.parse(history) : [];
    } catch (error) {
        console.error('Error getting search history:', error);
        return [];
    }
}

/**
 * Get the last searched city
 * @returns {string|null} Last city name or null
 */
function getLastCity() {
    try {
        return localStorage.getItem(STORAGE_KEYS.LAST_CITY);
    } catch (error) {
        console.error('Error getting last city:', error);
        return null;
    }
}

/**
 * Clear search history
 */
function clearSearchHistory() {
    try {
        localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY);
        localStorage.removeItem(STORAGE_KEYS.LAST_CITY);
    } catch (error) {
        console.error('Error clearing search history:', error);
    }
}

/**
 * Save user's preferred temperature unit
 * @param {string} unit - 'celsius' or 'fahrenheit'
 */
function saveTemperatureUnit(unit) {
    try {
        localStorage.setItem(STORAGE_KEYS.TEMPERATURE_UNIT, unit);
    } catch (error) {
        console.error('Error saving temperature unit:', error);
    }
}

/**
 * Get user's preferred temperature unit
 * @returns {string} 'celsius' or 'fahrenheit' (default: 'fahrenheit')
 */
function getTemperatureUnit() {
    try {
        return localStorage.getItem(STORAGE_KEYS.TEMPERATURE_UNIT) || 'fahrenheit';
    } catch (error) {
        console.error('Error getting temperature unit:', error);
        return 'fahrenheit';
    }
}

/**
 * Save user's theme preference
 * @param {string} theme - 'light' or 'dark'
 */
function saveTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
        console.error('Error saving theme:', error);
    }
}

/**
 * Get user's theme preference
 * @returns {string} 'light' or 'dark' (default: 'light')
 */
function getTheme() {
    try {
        return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    } catch (error) {
        console.error('Error getting theme:', error);
        return 'light';
    }
}
