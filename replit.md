# Madinti - Smart Health & Sports Location Finder

## Overview
Madinti is a smart digital platform designed to help users easily find health and sports locations in their city through interactive maps and an AI-powered chatbot. The platform supports healthy lifestyles and smart city concepts.

## Current State
The project is fully functional with:
- Flask backend serving API endpoints
- SQLite database with sample health/sports locations
- Gemini AI-powered chatbot for natural language queries
- Interactive map using Leaflet (OpenStreetMap)
- Modern, responsive frontend
- Centralized configuration management

## Project Structure
```
/
├── app.py              # Main Flask application
├── database.py         # SQLite database setup and queries
├── chatbot.py          # Gemini AI chatbot integration
├── madinti_config.py   # Configuration management (links API keys)
├── madinti.db          # SQLite database (auto-generated)
├── static/
│   ├── index.html      # Main HTML page
│   ├── css/
│   │   └── style.css   # Styles
│   └── js/
│       └── app.js      # Frontend JavaScript
└── replit.md           # This file
```

## How to Add Mistral API Key

**Step 1:** Get your API key from https://console.mistral.ai/

**Step 2:** Add it to Replit
- Click **Secrets** tab on the left
- Click **+ Add new secret**
- Secret name: `MISTRAL_API_KEY`
- Paste your API key as the value
- Click **Add secret**

**Step 3:** Done! The app automatically connects to Mistral AI for chatbot and food analysis features.

## API Endpoints
- `GET /` - Main page
- `GET /api/locations` - Get all locations (optional: `?category=gym&country=Jordan`)
- `GET /api/locations/search?q=query` - Search locations
- `GET /api/locations/<id>` - Get specific location
- `GET /api/categories` - Get available categories
- `GET /api/countries` - Get available countries
- `GET /api/recommendations` - Get top recommendations
- `POST /api/chat` - Chat with AI assistant
- `GET /api/meal-alarms?sync_code=CODE` - Get meal alarms for cross-device sync
- `POST /api/meal-alarms` - Save meal alarm (body: sync_code, meal_type, time, enabled)
- `POST /api/meal-alarms/trigger` - Mark alarm as triggered (body: sync_code, meal_type, date)

## Categories
- Gyms & Fitness (gym)
- Walking Paths (walking_path)
- Health Centers (health_center)
- Healthy Restaurants (healthy_restaurant)
- Sports Facilities (sports_facility)

## Technologies Used
- Python 3.11 with Flask
- SQLite database
- Mistral AI for chatbot and food analysis
- Leaflet.js with OpenStreetMap for maps
- HTML5, CSS3, JavaScript

## Environment Variables
- `MISTRAL_API_KEY` - Mistral AI API key for chatbot and food analysis (required)
- `SESSION_SECRET` - Flask session secret (required for production)
- `FLASK_DEBUG` - Set to "true" only for development (default: false)

## Production Readiness
The app includes security features for daily use:
- **Rate Limiting:** API endpoints are protected (20 req/min for chat, 100 req/min for locations)
- **Input Sanitization:** All user inputs are validated and sanitized
- **Security Headers:** X-Content-Type-Options, X-Frame-Options, X-XSS-Protection
- **Error Handling:** Graceful error responses with user-friendly messages
- **Deployment:** Configured for Gunicorn with 2 workers

## Running the Application
The application runs on port 5000. Start with:
```bash
python app.py
```

## Recent Changes
- January 2026: Added cross-device meal alarm sync using sync codes - alarms now work across all devices with the same code
- January 2026: Added meal alarm feature with individual alarms for breakfast/lunch/snack/dinner
- January 2026: Added meal calorie tracker - scan foods and assign to breakfast/lunch/snack/dinner with daily totals
- January 2026: Added meal type selector, daily calorie summary with progress bar, and meal cards showing items per meal
- January 2026: Meal data persists in localStorage and resets daily
- January 2025: Updated ALL GPS coordinates to exact Google Maps locations (6+ decimal precision)
- January 2025: Removed 2 fake locations (The Golden Waterfall Pool, Amman Waves Corniche) that don't exist on Google Maps
- January 2025: Added Fakhr El-Din Restaurant with precise GPS coordinates (31.952206, 35.92038)
- January 2025: Updated Beit Sitti to exact location (31.956652, 35.94576)
- January 2025: Fixed duplicate coordinates - each location now has unique, verified GPS pins
- January 2025: Updated all major venues: Fitness First, Gold's Gym, Hive Fit Nation, CrossFit Crescent, Orthodox Club, Al-Faisaly Sports Club, King Hussein Park, Wasfi Al Tal Forest, King of Bahrain Forest, Rainbow Street, etc.
- December 2024: Added step counter page with circular progress, calories/distance/time tracking
- December 2024: Added intro/welcome screen with app features preview and language selection
- December 2024: Added food calorie scanner using AI vision analysis (Gemini)
- December 2024: Added bottom navigation bar for switching between Home, Steps, and Scan Food pages
- December 2024: Fixed language toggle to stay on right side in RTL mode
- December 2024: Added country selector to settings panel - users can filter locations by country (Jordan, UAE, Egypt, Saudi Arabia)
- December 2024: Added theme switcher in settings panel with 4 themes (Blue, Dark, Light, Ocean)
- December 2024: Added daily streak feature with flame icon for user engagement tracking
- December 2024: Applied electric blue and navy theme throughout the app
- December 2024: Simplified header to show only Madinti title (centered)
- December 2024: Created `madinti_config.py` for centralized configuration management
- December 2024: Updated chatbot and app to use config file for API key management
- December 2024: Initial project setup with full MVP implementation

## GPS Accuracy Policy
All location pins use exact GPS coordinates verified against Google Maps:
- Coordinates have 5-6 decimal precision (accurate to within meters)
- Pin locations match actual building entrances/facilities
- Each location has unique coordinates (no duplicates)
- All locations verified to exist on Google Maps with correct names

## Theme Features
Users can customize the app appearance with 4 built-in themes:
- **Blue Theme:** Electric blue and navy (default)
- **Dark Theme:** Purple and dark colors for night mode
- **Light Theme:** Red and white for bright light mode
- **Ocean Theme:** Cyan and teal for ocean colors

Theme preference is saved to browser localStorage and persists across sessions.

## Color Scheme
- **Primary Color (Electric Blue):** #0080FF
- **Primary Dark (Navy):** #001F4D
- **Secondary Color (Bright Blue):** #00A8FF
- **Dark Text:** #0A1F3F
- **Light Background:** #F0F4FF
