from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from database import init_db, get_all_locations, get_locations_by_category, search_locations, get_location_by_id, get_all_countries
from chatbot import chat_with_gemini, get_quick_recommendations
from madinti_config import config

app = Flask(__name__, static_folder='static', static_url_path='')
CORS(app)

app.config['SECRET_KEY'] = config.SESSION_SECRET

init_db()

@app.route('/')
def index():
    """Serve the main page."""
    return send_from_directory('static', 'index.html')

@app.route('/api/locations', methods=['GET'])
def api_get_locations():
    """Get all locations or filter by category and/or country."""
    category = request.args.get('category')
    country = request.args.get('country')
    
    if category:
        locations = get_locations_by_category(category, country)
    else:
        locations = get_all_locations(country)
    
    return jsonify({
        "success": True,
        "count": len(locations),
        "locations": locations
    })

@app.route('/api/locations/search', methods=['GET'])
def api_search_locations():
    """Search locations by query."""
    query = request.args.get('q', '')
    
    if not query:
        return jsonify({
            "success": False,
            "error": "Search query is required"
        }), 400
    
    locations = search_locations(query)
    
    return jsonify({
        "success": True,
        "query": query,
        "count": len(locations),
        "locations": locations
    })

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

@app.route('/api/maps-key', methods=['GET'])
def api_get_maps_key():
    """Get Google Maps API key."""
    return jsonify({
        "success": True,
        "key": config.GOOGLE_API_KEY
    })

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
def api_chat():
    """Chat with the AI assistant."""
    data = request.get_json()
    
    if not data or 'message' not in data:
        return jsonify({
            "success": False,
            "error": "Message is required"
        }), 400
    
    user_message = data['message']
    conversation_history = data.get('history', [])
    
    response = chat_with_gemini(user_message, conversation_history)
    
    return jsonify({
        "success": True,
        "response": response
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        "status": "healthy",
        "service": "Madinti API"
    })

@app.route('/api/analyze-food', methods=['POST'])
def api_analyze_food():
    """Analyze food image for calories and nutritional info."""
    from chatbot import analyze_food_image
    
    data = request.get_json()
    
    if not data or 'image' not in data:
        return jsonify({
            "success": False,
            "error": "Image data is required"
        }), 400
    
    image_data = data['image']
    lang = data.get('lang', 'en')
    
    result = analyze_food_image(image_data, lang)
    
    return jsonify({
        "success": True,
        "analysis": result
    })

@app.after_request
def add_header(response):
    response.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

if __name__ == '__main__':
    app.run(host=config.HOST, port=config.PORT, debug=config.DEBUG)
