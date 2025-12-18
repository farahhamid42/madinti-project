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

## Project Structure
```
/
├── app.py              # Main Flask application
├── database.py         # SQLite database setup and queries
├── chatbot.py          # Gemini AI chatbot integration
├── madinti.db          # SQLite database (auto-generated)
├── static/
│   ├── index.html      # Main HTML page
│   ├── css/
│   │   └── style.css   # Styles
│   └── js/
│       └── app.js      # Frontend JavaScript
└── replit.md           # This file
```

## API Endpoints
- `GET /` - Main page
- `GET /api/locations` - Get all locations (optional: `?category=gym`)
- `GET /api/locations/search?q=query` - Search locations
- `GET /api/locations/<id>` - Get specific location
- `GET /api/categories` - Get available categories
- `GET /api/recommendations` - Get top recommendations
- `POST /api/chat` - Chat with AI assistant

## Categories
- Gyms & Fitness (gym)
- Walking Paths (walking_path)
- Health Centers (health_center)
- Healthy Restaurants (healthy_restaurant)
- Sports Facilities (sports_facility)

## Technologies Used
- Python 3.11 with Flask
- SQLite database
- Gemini AI (Google) for chatbot
- Leaflet.js with OpenStreetMap for maps
- HTML5, CSS3, JavaScript

## Environment Variables
- `SESSION_SECRET` - Flask session secret
- `GEMINI_API_KEY` - Google Gemini API key for AI chatbot

## Running the Application
The application runs on port 5000. Start with:
```bash
python app.py
```

## Recent Changes
- December 2024: Initial project setup with full MVP implementation
