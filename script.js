// OpenWeatherMap API Key - Replace with your own API key
// const API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
const API_KEY = '862c5a67ccc8b882fc0d13131b34d233';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const quickCities = document.querySelectorAll('.quick-city');
const weatherContainer = document.getElementById('weatherContainer');
const loading = document.getElementById('loading');
const weatherContent = document.getElementById('weatherContent');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// Weather display elements
const cityName = document.getElementById('cityName');
const country = document.getElementById('country');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const localTime = document.getElementById('localTime');

// Weather icon mapping
const weatherIcons = {
    '01d': 'https://openweathermap.org/img/wn/01d@4x.png',
    '01n': 'https://openweathermap.org/img/wn/01n@4x.png',
    '02d': 'https://openweathermap.org/img/wn/02d@4x.png',
    '02n': 'https://openweathermap.org/img/wn/02n@4x.png',
    '03d': 'https://openweathermap.org/img/wn/03d@4x.png',
    '03n': 'https://openweathermap.org/img/wn/03n@4x.png',
    '04d': 'https://openweathermap.org/img/wn/04d@4x.png',
    '04n': 'https://openweathermap.org/img/wn/04n@4x.png',
    '09d': 'https://openweathermap.org/img/wn/09d@4x.png',
    '09n': 'https://openweathermap.org/img/wn/09n@4x.png',
    '10d': 'https://openweathermap.org/img/wn/10d@4x.png',
    '10n': 'https://openweathermap.org/img/wn/10n@4x.png',
    '11d': 'https://openweathermap.org/img/wn/11d@4x.png',
    '11n': 'https://openweathermap.org/img/wn/11n@4x.png',
    '13d': 'https://openweathermap.org/img/wn/13d@4x.png',
    '13n': 'https://openweathermap.org/img/wn/13n@4x.png',
    '50d': 'https://openweathermap.org/img/wn/50d@4x.png',
    '50n': 'https://openweathermap.org/img/wn/50n@4x.png'
};

// Show loading state
function showLoading() {
    loading.style.display = 'flex';
    weatherContent.style.display = 'none';
    errorMessage.style.display = 'none';
}

// Show weather content
function showWeather() {
    loading.style.display = 'none';
    weatherContent.style.display = 'block';
    errorMessage.style.display = 'none';
}

// Show error message
function showError(message) {
    loading.style.display = 'none';
    weatherContent.style.display = 'none';
    errorMessage.style.display = 'flex';
    errorText.textContent = message;
}

// Fetch weather data
async function fetchWeather(city) {
    showLoading();

    try {
        const response = await fetch(
            `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your API key configuration.');
            } else {
                throw new Error('Unable to fetch weather data. Please try again later.');
            }
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

// Display weather data
function displayWeather(data) {
    // Update location info
    cityName.textContent = data.name;
    country.textContent = getCountryName(data.sys.country);

    // Update weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.innerHTML = `<img src="${weatherIcons[iconCode] || weatherIcons['01d']}" alt="${data.weather[0].description}">`;

    // Update temperature
    temperature.textContent = Math.round(data.main.temp);
    description.textContent = data.weather[0].description;

    // Update weather details
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    // Calculate and display local time
    const timezoneOffset = data.timezone;
    const localTimeStr = getLocalTime(timezoneOffset);
    localTime.textContent = localTimeStr;

    showWeather();
}

// Get country name from code
function getCountryName(code) {
    const countryNames = {
        'US': 'United States',
        'GB': 'United Kingdom',
        'CA': 'Canada',
        'AU': 'Australia',
        'DE': 'Germany',
        'FR': 'France',
        'JP': 'Japan',
        'IN': 'India',
        'BR': 'Brazil',
        'RU': 'Russia',
        'CN': 'China',
        'IT': 'Italy',
        'ES': 'Spain',
        'MX': 'Mexico',
        'KR': 'South Korea',
        'NL': 'Netherlands',
        'SE': 'Sweden',
        'NO': 'Norway',
        'DK': 'Denmark',
        'FI': 'Finland',
        'CH': 'Switzerland',
        'AT': 'Austria',
        'BE': 'Belgium',
        'PL': 'Poland',
        'CZ': 'Czech Republic',
        'GR': 'Greece',
        'PT': 'Portugal',
        'IE': 'Ireland',
        'NZ': 'New Zealand',
        'SG': 'Singapore',
        'HK': 'Hong Kong',
        'TH': 'Thailand',
        'VN': 'Vietnam',
        'ID': 'Indonesia',
        'MY': 'Malaysia',
        'PH': 'Philippines',
        'AE': 'United Arab Emirates',
        'SA': 'Saudi Arabia',
        'TR': 'Turkey',
        'IL': 'Israel',
        'EG': 'Egypt',
        'ZA': 'South Africa',
        'NG': 'Nigeria',
        'KE': 'Kenya',
        'AR': 'Argentina',
        'CO': 'Colombia',
        'CL': 'Chile',
        'PE': 'Peru',
        'VE': 'Venezuela',
        'UA': 'Ukraine',
        'RO': 'Romania',
        'HU': 'Hungary',
        'BG': 'Bulgaria',
        'HR': 'Croatia',
        'SI': 'Slovenia',
        'SK': 'Slovakia',
        'LT': 'Lithuania',
        'LV': 'Latvia',
        'EE': 'Estonia',
        'IS': 'Iceland',
        'LU': 'Luxembourg',
        'MT': 'Malta',
        'CY': 'Cyprus',
        'AL': 'Albania',
        'MK': 'North Macedonia',
        'BA': 'Bosnia and Herzegovina',
        'ME': 'Montenegro',
        'RS': 'Serbia',
        'XK': 'Kosovo'
    };

    return countryNames[code] || code;
}

// Get local time based on timezone offset
function getLocalTime(offset) {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const cityTime = new Date(utc + (offset * 1000));
    
    const hours = cityTime.getHours().toString().padStart(2, '0');
    const minutes = cityTime.getMinutes().toString().padStart(2, '0');
    
    return `${hours}:${minutes}`;
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

quickCities.forEach(button => {
    button.addEventListener('click', () => {
        const city = button.getAttribute('data-city');
        cityInput.value = city;
        fetchWeather(city);
    });
});

// Check if API key is set
function checkApiKey() {
    if (API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
        showError('Please set your OpenWeatherMap API key in the script.js file to use this app.');
        return false;
    }
    return true;
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    if (checkApiKey()) {
        // Load default city
        fetchWeather('London');
    }
});
