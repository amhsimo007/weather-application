# Global Weather App

A sophisticated, modern weather application built with pure HTML, CSS, and JavaScript. Features a beautiful gradient design, real-time weather data from OpenWeatherMap API, and a responsive interface that works on all devices.

## Features

- **Real-time Weather Data**: Fetches current weather conditions for any city worldwide
- **Beautiful UI**: Modern gradient design with smooth animations and transitions
- **Quick City Access**: Pre-configured buttons for popular cities (London, New York, Tokyo, Paris, Sydney)
- **Comprehensive Weather Info**: Displays temperature, feels like, humidity, wind speed, pressure, visibility, and local time
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatically adapts to system dark mode preferences
- **Error Handling**: Graceful error messages for invalid cities or API issues
- **Loading States**: Visual feedback while fetching weather data

## Prerequisites

Before using this app, you need to obtain a free API key from OpenWeatherMap:

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section in your dashboard
4. Copy your API key

## Installation

1. Clone or download this repository
2. Open the `script.js` file
3. Replace `YOUR_OPENWEATHERMAP_API_KEY` on line 2 with your actual OpenWeatherMap API key:

```javascript
const API_KEY = 'your_actual_api_key_here';
```

4. Save the file

## Usage

### Local Development

Simply open `index.html` in your web browser:

```bash
# Option 1: Double-click index.html
# Option 2: Use a local server
python -m http.server 8000
# Then visit http://localhost:8000
```

### Deployment

This app can be deployed to any static hosting service:

#### GitHub Pages
1. Push the code to a GitHub repository
2. Go to repository Settings > Pages
3. Select the main branch as source
4. Your app will be live at `https://yourusername.github.io/repository-name`

#### Netlify
1. Drag and drop the `weather-app` folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your app will be deployed instantly

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

#### Other Options
- AWS S3 + CloudFront
- Cloudflare Pages
- Firebase Hosting
- Any static file hosting service

## File Structure

```
weather-app/
├── index.html      # Main HTML structure
├── styles.css      # Sophisticated styling with animations
├── script.js       # JavaScript logic and API integration
└── README.md       # This file
```

## How It Works

1. **Search**: Enter a city name in the search box or click a quick city button
2. **API Request**: The app sends a request to OpenWeatherMap API with the city name
3. **Data Processing**: Weather data is received and processed
4. **Display**: The UI updates with current weather information including:
   - City name and country
   - Current temperature and weather description
   - Weather icon
   - Feels like temperature
   - Humidity percentage
   - Wind speed
   - Atmospheric pressure
   - Visibility distance
   - Local time based on timezone

## API Rate Limits

The free OpenWeatherMap tier includes:
- 60 calls/minute
- 1,000,000 calls/month

For higher limits, consider upgrading to a paid plan.

## Customization

### Changing Colors
Edit the gradient colors in `styles.css`:
```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
}
```

### Adding More Quick Cities
Add buttons in `index.html`:
```html
<button class="quick-city" data-city="YourCity">YourCity</button>
```

### Changing Default City
Edit the last line in `script.js`:
```javascript
fetchWeather('YourDefaultCity');
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Troubleshooting

**"Invalid API key" error**
- Ensure you've replaced the placeholder API key in script.js
- Verify your API key is active on OpenWeatherMap

**"City not found" error**
- Check the spelling of the city name
- Try using the city name in English
- Some smaller cities may not be in the database

**Weather not updating**
- Check your internet connection
- Verify the API key is still valid
- Check OpenWeatherMap service status

## License

This project is open source and available for personal and commercial use.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from [OpenWeatherMap](https://openweathermap.org/weather-conditions)
- Font: [Poppins](https://fonts.google.com/specimen/Poppins) by Google Fonts

## Support

For issues or questions, please refer to the OpenWeatherMap [documentation](https://openweathermap.org/api).

---

Enjoy your beautiful weather app! 🌤️
