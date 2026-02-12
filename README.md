# 🌤️ Weather Dashboard

A modern, responsive weather dashboard application that provides current weather conditions and a 5-day forecast for any city worldwide. Built with vanilla JavaScript, featuring async/await API calls, local storage for user preferences, and a clean, accessible UI.

## ✨ Features

### Core Functionality
- **Real-time Weather Data**: Get current weather conditions including temperature, humidity, wind speed, and UV index
- **5-Day Forecast**: View detailed weather predictions for the next 5 days
- **City Search**: Search for any city worldwide and get instant weather updates
- **Search History**: Quick access to recently searched cities (saves up to 10 cities)
- **Persistent Storage**: User preferences and search history saved in Local Storage

### Technical Features
- ✅ **Async/Await**: Modern asynchronous JavaScript for API calls
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages
- ✅ **Loading States**: Visual feedback during data fetching
- ✅ **Responsive Design**: Fully responsive layout that works on all devices
- ✅ **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- ✅ **Clean Architecture**: Modular code structure with separation of concerns

## 🏗️ Project Structure

```
Weather-Dashboard/
│
├── index.html              # Main HTML file
├── README.md              # Project documentation
│
├── css/
│   └── styles.css         # Responsive styles and animations
│
├── js/
│   ├── api.js            # API calls using async/await
│   ├── storage.js        # Local Storage operations
│   └── app.js            # Main application logic and UI
│
└── screenshots/          # Application screenshots
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Vanilla JS with async/await
- **OpenWeatherMap API**: Weather data provider
- **Local Storage API**: Data persistence
- **Font Awesome**: Icons

## 📋 Prerequisites

Before running this project, you need:

1. A modern web browser (Chrome, Firefox, Safari, or Edge)
2. An API key from [OpenWeatherMap](https://openweathermap.org/api)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Weather-Dashboard.git
cd Weather-Dashboard
```

### 2. Get Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate your API key (Note: The demo uses a sample key - replace it with your own)

### 3. Configure API Key (Optional)

Open `js/api.js` and replace the API key:

```javascript
const API_KEY = 'your_api_key_here';
```

### 4. Run the Application

Simply open `index.html` in your web browser, or use a local server:

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js (http-server):**
```bash
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## 💻 Usage

### Searching for Weather

1. Enter a city name in the search box
2. Click the search button or press Enter
3. View current weather and 5-day forecast

### Using Search History

- Click on any city in the "Recent Searches" list to quickly view its weather
- The last searched city is automatically loaded when you revisit the app
- Click "Clear History" to remove all saved searches

### Understanding Weather Data

- **Temperature**: Displayed in Fahrenheit (°F)
- **Feels Like**: Apparent temperature considering humidity and wind
- **Humidity**: Percentage of moisture in the air
- **Wind Speed**: Speed in miles per hour (mph)
- **UV Index**: 
  - 0-2 (Low) - Green
  - 3-5 (Moderate) - Yellow
  - 6-7 (High) - Orange
  - 8-10 (Very High) - Red
  - 11+ (Extreme) - Purple

## 🏗️ Architecture

### Code Organization

The application follows a modular architecture with three main JavaScript files:

#### `js/api.js` - API Layer
- Handles all interactions with OpenWeatherMap API
- Uses async/await for cleaner asynchronous code
- Implements error handling for API failures
- Functions:
  - `getCurrentWeather(city)` - Fetches current weather
  - `getForecast(cityId)` - Fetches 5-day forecast
  - `getUVIndex(lat, lon)` - Fetches UV index
  - `getCompleteWeatherData(city)` - Fetches all data in parallel

#### `js/storage.js` - Storage Layer
- Manages all Local Storage operations
- Functions:
  - `saveCityToHistory(city)` - Saves searched city
  - `getSearchHistory()` - Retrieves search history
  - `getLastCity()` - Gets last searched city
  - `clearSearchHistory()` - Clears all history
  - Temperature unit and theme preferences (extensible)

#### `js/app.js` - Application Layer
- Main application logic and UI rendering
- Event handling and user interactions
- DOM manipulation
- Coordinates API and Storage layers

## 🎨 Styling & Responsiveness

### CSS Features

- **CSS Variables**: Easy theme customization
- **CSS Grid**: Modern layout structure
- **Flexbox**: Component alignment
- **Media Queries**: Responsive breakpoints
  - Desktop: 1024px+
  - Tablet: 768px - 1023px
  - Mobile: < 768px

### Accessibility Features

- Semantic HTML5 elements
- ARIA labels and live regions
- Keyboard navigation support
- Focus visible indicators
- Screen reader friendly
- Color contrast compliance

## 🔄 API Endpoints Used

### Current Weather
```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
```

### 5-Day Forecast
```
GET https://api.openweathermap.org/data/2.5/forecast?id={cityId}&appid={API_KEY}&units=metric
```

### UV Index
```
GET https://api.openweathermap.org/data/2.5/uvi?appid={API_KEY}&lat={lat}&lon={lon}
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] Search for a valid city
- [ ] Search for an invalid city (error handling)
- [ ] Click on a city in search history
- [ ] Clear search history
- [ ] Test on different screen sizes
- [ ] Test keyboard navigation
- [ ] Test with screen reader
- [ ] Reload page (persistence check)

## 🐛 Known Issues

- API rate limiting may occur with the free tier (60 calls/minute)
- Some city names may require country codes for accuracy (e.g., "Portland, US")

## 🚀 Future Enhancements

- [ ] Toggle between Celsius and Fahrenheit
- [ ] Dark mode theme
- [ ] Geolocation support (current location)
- [ ] Weather alerts and warnings
- [ ] Hourly forecast
- [ ] Multiple city comparison
- [ ] Weather maps integration
- [ ] PWA support (offline functionality)

## 📄 License

This project is licensed under the MIT License.

## 👏 Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons by [Font Awesome](https://fontawesome.com/)

## 📞 Contact

Developed by: **Vetcha Yateesh**

---

⭐ If you found this project helpful, please give it a star!

## 📚 Resources

- [OpenWeatherMap API Documentation](https://openweathermap.org/api)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN Web Docs - Local Storage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)


