from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from functools import wraps
from collections import defaultdict
import time
import re
from database import init_db, get_all_locations, get_locations_by_category, search_locations, get_location_by_id, get_all_countries, get_meal_alarms, save_meal_alarm, mark_alarm_triggered
from chatbot import chat_with_gemini, get_quick_recommendations
from madinti_config import config

app = Flask(__name__, static_folder='static', static_url_path='')

# Restrict CORS to same origin in production
CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST"]}})

# Validate configuration
if not config.SESSION_SECRET:
    import secrets
    config.SESSION_SECRET = secrets.token_hex(32)
    print("WARNING: Using generated SESSION_SECRET. Set SESSION_SECRET env var for production.")

app.config['SECRET_KEY'] = config.SESSION_SECRET

# Simple rate limiting - keyed by (endpoint, IP)
rate_limit_store = defaultdict(list)

def rate_limit(max_requests=60, window=60):
    """Rate limiting decorator - per endpoint per IP."""
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            client_ip = request.remote_addr or 'unknown'
            endpoint_key = f"{f.__name__}:{client_ip}"
            current_time = time.time()
            
            # Clean old entries
            rate_limit_store[endpoint_key] = [
                t for t in rate_limit_store[endpoint_key] 
                if current_time - t < window
            ]
            
            if len(rate_limit_store[endpoint_key]) >= max_requests:
                return jsonify({
                    "success": False,
                    "error": "Rate limit exceeded. Please try again later."
                }), 429
            
            rate_limit_store[endpoint_key].append(current_time)
            return f(*args, **kwargs)
        return wrapper
    return decorator

def sanitize_input(text, max_length=1000):
    """Sanitize user input to prevent XSS and limit length."""
    if not text:
        return ""
    text = str(text)[:max_length]
    # Remove potentially dangerous characters
    text = re.sub(r'[<>]', '', text)
    return text.strip()

def handle_error(error_msg, status_code=500):
    """Standardized error response."""
    return jsonify({
        "success": False,
        "error": error_msg
    }), status_code

init_db()

@app.route('/')
def index():
    """Serve the main page."""
    return send_from_directory('static', 'index.html')

@app.route('/api/locations', methods=['GET'])
@rate_limit(max_requests=100, window=60)
def api_get_locations():
    """Get all locations or filter by category and/or country."""
    try:
        category = sanitize_input(request.args.get('category', ''), 50)
        country = sanitize_input(request.args.get('country', ''), 50)
        
        if category:
            locations = get_locations_by_category(category, country if country else None)
        else:
            locations = get_all_locations(country if country else None)
        
        return jsonify({
            "success": True,
            "count": len(locations),
            "locations": locations
        })
    except Exception as e:
        return handle_error("Failed to retrieve locations", 500)

@app.route('/api/locations/search', methods=['GET'])
@rate_limit(max_requests=60, window=60)
def api_search_locations():
    """Search locations by query."""
    try:
        query = sanitize_input(request.args.get('q', ''), 200)
        
        if not query:
            return handle_error("Search query is required", 400)
        
        locations = search_locations(query)
        
        return jsonify({
            "success": True,
            "query": query,
            "count": len(locations),
            "locations": locations
        })
    except Exception as e:
        return handle_error("Search failed", 500)

@app.route('/api/locations/<int:location_id>', methods=['GET'])
def api_get_location(location_id):
    """Get a specific location by ID."""
    location = get_location_by_id(location_id)
    
    if location:
        return jsonify({
            "success": True,
            "location": location
        })
    else:
        return jsonify({
            "success": False,
            "error": "Location not found"
        }), 404

@app.route('/api/countries', methods=['GET'])
def api_get_countries():
    """Get available countries."""
    countries = get_all_countries()
    return jsonify({
        "success": True,
        "countries": countries
    })

@app.route('/api/categories', methods=['GET'])
def api_get_categories():
    """Get available categories."""
    categories = [
        {"id": "gym", "name": "Gyms & Fitness", "icon": "dumbbell"},
        {"id": "walking_path", "name": "Walking Paths", "icon": "route"},
        {"id": "health_center", "name": "Health Centers", "icon": "hospital"},
        {"id": "healthy_restaurant", "name": "Healthy Restaurants", "icon": "utensils"},
        {"id": "sports_facility", "name": "Sports Facilities", "icon": "futbol"}
    ]
    
    return jsonify({
        "success": True,
        "categories": categories
    })

@app.route('/api/recommendations', methods=['GET'])
def api_get_recommendations():
    """Get quick recommendations."""
    category = request.args.get('category')
    recommendations = get_quick_recommendations(category)
    
    return jsonify({
        "success": True,
        "recommendations": recommendations
    })

@app.route('/api/chat', methods=['POST'])
@rate_limit(max_requests=20, window=60)
def api_chat():
    """Chat with the AI assistant."""
    try:
        data = request.get_json()
        
        if not data or 'message' not in data:
            return handle_error("Message is required", 400)
        
        user_message = sanitize_input(data['message'], 2000)
        
        if not user_message:
            return handle_error("Message cannot be empty", 400)
        
        conversation_history = data.get('history', [])
        if not isinstance(conversation_history, list):
            conversation_history = []
        
        user_profile = data.get('userProfile', {})
        if not isinstance(user_profile, dict):
            user_profile = {}
        
        lang = sanitize_input(data.get('lang', 'en'), 5)
        if lang not in ['en', 'ar']:
            lang = 'en'
        
        response = chat_with_gemini(user_message, conversation_history, user_profile, lang)
        
        return jsonify({
            "success": True,
            "response": response
        })
    except Exception as e:
        return handle_error("Chat service temporarily unavailable", 500)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        "status": "healthy",
        "service": "Madinti API"
    })

@app.route('/api/analyze-food', methods=['POST'])
@rate_limit(max_requests=10, window=60)
def api_analyze_food():
    """Analyze food image for calories and nutritional info."""
    try:
        from chatbot import analyze_food_image
        
        data = request.get_json()
        
        if not data or 'image' not in data:
            return handle_error("Image data is required", 400)
        
        image_data = data['image']
        
        # Validate base64 image data (limit size to ~5MB)
        if len(image_data) > 7000000:
            return handle_error("Image too large. Maximum size is 5MB.", 400)
        
        lang = sanitize_input(data.get('lang', 'en'), 5)
        if lang not in ['en', 'ar']:
            lang = 'en'
        
        result = analyze_food_image(image_data, lang)
        
        return jsonify({
            "success": True,
            "analysis": result
        })
    except Exception as e:
        return handle_error("Food analysis service temporarily unavailable", 500)

# ============ Meal Alarm API Endpoints ============

@app.route('/api/meal-alarms', methods=['GET'])
@rate_limit(max_requests=60, window=60)
def api_get_meal_alarms():
    """Get meal alarms for a sync code."""
    try:
        sync_code = request.args.get('sync_code', '').strip()
        
        if not sync_code or len(sync_code) < 4 or len(sync_code) > 20:
            return handle_error("Invalid sync code", 400)
        
        sync_code = sanitize_input(sync_code, 20)
        alarms = get_meal_alarms(sync_code)
        
        return jsonify({
            "success": True,
            "alarms": alarms
        })
    except Exception as e:
        return handle_error("Failed to get alarms", 500)

@app.route('/api/meal-alarms', methods=['POST'])
@rate_limit(max_requests=30, window=60)
def api_save_meal_alarm():
    """Save or update a meal alarm."""
    try:
        data = request.get_json()
        
        if not data:
            return handle_error("Request data required", 400)
        
        sync_code = sanitize_input(data.get('sync_code', ''), 20)
        meal_type = sanitize_input(data.get('meal_type', ''), 20)
        alarm_time = sanitize_input(data.get('time', ''), 10)
        enabled = bool(data.get('enabled', False))
        
        if not sync_code or len(sync_code) < 4:
            return handle_error("Sync code must be at least 4 characters", 400)
        
        if meal_type not in ['breakfast', 'lunch', 'snack', 'dinner']:
            return handle_error("Invalid meal type", 400)
        
        # Validate time format (HH:MM)
        import re
        if not re.match(r'^([01]?[0-9]|2[0-3]):[0-5][0-9]$', alarm_time):
            return handle_error("Invalid time format", 400)
        
        save_meal_alarm(sync_code, meal_type, alarm_time, enabled)
        
        return jsonify({
            "success": True,
            "message": "Alarm saved"
        })
    except Exception as e:
        return handle_error("Failed to save alarm", 500)

@app.route('/api/meal-alarms/trigger', methods=['POST'])
@rate_limit(max_requests=30, window=60)
def api_trigger_alarm():
    """Mark an alarm as triggered for today."""
    try:
        data = request.get_json()
        
        if not data:
            return handle_error("Request data required", 400)
        
        sync_code = sanitize_input(data.get('sync_code', ''), 20)
        meal_type = sanitize_input(data.get('meal_type', ''), 20)
        date_str = sanitize_input(data.get('date', ''), 20)
        
        if not sync_code or not meal_type or not date_str:
            return handle_error("Missing required fields", 400)
        
        mark_alarm_triggered(sync_code, meal_type, date_str)
        
        return jsonify({
            "success": True,
            "message": "Alarm trigger recorded"
        })
    except Exception as e:
        return handle_error("Failed to record trigger", 500)

@app.after_request
def add_header(response):
    # Cache control
    response.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    # Security headers
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'SAMEORIGIN'
    response.headers['X-XSS-Protection'] = '1; mode=block'
    response.headers['Referrer-Policy'] = 'strict-origin-when-cross-origin'
    return response

@app.errorhandler(404)
def not_found(e):
    return handle_error("Resource not found", 404)

@app.errorhandler(500)
def server_error(e):
    return handle_error("Internal server error", 500)

@app.errorhandler(429)
def rate_limit_exceeded(e):
    return handle_error("Too many requests. Please slow down.", 429)

if __name__ == '__main__':
    app.run(host=config.HOST, port=config.PORT, debug=config.DEBUG)
