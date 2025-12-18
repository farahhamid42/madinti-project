import sqlite3
import json
import os

DATABASE_PATH = 'madinti.db'

def get_db_connection():
    """Create a database connection."""
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    """Initialize the database with tables and sample data."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS locations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            category TEXT NOT NULL,
            description TEXT,
            address TEXT,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL,
            phone TEXT,
            website TEXT,
            hours TEXT,
            rating REAL DEFAULT 0,
            amenities TEXT
        )
    ''')
    
    cursor.execute('SELECT COUNT(*) FROM locations')
    count = cursor.fetchone()[0]
    
    if count == 0:
        sample_locations = [
            {
                "name": "City Fitness Center",
                "category": "gym",
                "description": "Modern gym with state-of-the-art equipment, personal trainers, and group classes.",
                "address": "123 Main Street, Downtown",
                "latitude": 40.7128,
                "longitude": -74.0060,
                "phone": "+1 555-0101",
                "website": "https://cityfitness.example.com",
                "hours": "Mon-Fri: 6AM-10PM, Sat-Sun: 8AM-8PM",
                "rating": 4.5,
                "amenities": json.dumps(["weights", "cardio", "pool", "sauna", "classes"])
            },
            {
                "name": "Green Park Walking Trail",
                "category": "walking_path",
                "description": "Beautiful 5km walking and jogging trail through scenic parkland with rest areas.",
                "address": "Green Park, North District",
                "latitude": 40.7180,
                "longitude": -74.0100,
                "phone": "",
                "website": "",
                "hours": "Open 24 hours",
                "rating": 4.8,
                "amenities": json.dumps(["benches", "water fountains", "restrooms", "bike friendly"])
            },
            {
                "name": "Wellness Medical Center",
                "category": "health_center",
                "description": "Comprehensive health center offering checkups, sports medicine, and rehabilitation services.",
                "address": "456 Health Avenue, Medical District",
                "latitude": 40.7150,
                "longitude": -74.0080,
                "phone": "+1 555-0202",
                "website": "https://wellnessmed.example.com",
                "hours": "Mon-Fri: 8AM-6PM, Sat: 9AM-2PM",
                "rating": 4.6,
                "amenities": json.dumps(["sports medicine", "physical therapy", "nutrition counseling"])
            },
            {
                "name": "Fresh & Healthy Kitchen",
                "category": "healthy_restaurant",
                "description": "Farm-to-table restaurant specializing in nutritious meals, smoothies, and vegan options.",
                "address": "789 Organic Lane, Food District",
                "latitude": 40.7100,
                "longitude": -74.0050,
                "phone": "+1 555-0303",
                "website": "https://freshhealthy.example.com",
                "hours": "Mon-Sun: 7AM-9PM",
                "rating": 4.7,
                "amenities": json.dumps(["vegan options", "gluten-free", "organic", "smoothie bar"])
            },
            {
                "name": "Olympic Swimming Pool",
                "category": "sports_facility",
                "description": "Olympic-sized swimming pool with lanes for lap swimming and areas for recreational use.",
                "address": "321 Aquatic Center Road",
                "latitude": 40.7200,
                "longitude": -74.0120,
                "phone": "+1 555-0404",
                "website": "https://olympicpool.example.com",
                "hours": "Mon-Fri: 6AM-9PM, Sat-Sun: 7AM-7PM",
                "rating": 4.4,
                "amenities": json.dumps(["lap lanes", "diving board", "kids pool", "lessons"])
            },
            {
                "name": "Riverside Yoga Studio",
                "category": "gym",
                "description": "Peaceful yoga studio offering classes for all levels, meditation sessions, and wellness workshops.",
                "address": "555 River View Road",
                "latitude": 40.7090,
                "longitude": -74.0030,
                "phone": "+1 555-0505",
                "website": "https://riversideyoga.example.com",
                "hours": "Mon-Sun: 6AM-9PM",
                "rating": 4.9,
                "amenities": json.dumps(["yoga classes", "meditation", "workshops", "private sessions"])
            },
            {
                "name": "Community Sports Complex",
                "category": "sports_facility",
                "description": "Multi-sport facility with basketball courts, tennis courts, and soccer fields.",
                "address": "888 Sports Boulevard",
                "latitude": 40.7220,
                "longitude": -74.0150,
                "phone": "+1 555-0606",
                "website": "https://communitysports.example.com",
                "hours": "Mon-Sun: 7AM-10PM",
                "rating": 4.3,
                "amenities": json.dumps(["basketball", "tennis", "soccer", "volleyball", "equipment rental"])
            },
            {
                "name": "Nature Trail Reserve",
                "category": "walking_path",
                "description": "10km nature trail through forest and wetlands, perfect for hiking and bird watching.",
                "address": "Nature Reserve, East Side",
                "latitude": 40.7250,
                "longitude": -74.0000,
                "phone": "",
                "website": "https://naturetrail.example.com",
                "hours": "Sunrise to Sunset",
                "rating": 4.7,
                "amenities": json.dumps(["hiking trails", "bird watching", "picnic areas", "parking"])
            },
            {
                "name": "Holistic Health Clinic",
                "category": "health_center",
                "description": "Integrative health clinic combining traditional and alternative medicine approaches.",
                "address": "234 Wellness Street",
                "latitude": 40.7080,
                "longitude": -74.0090,
                "phone": "+1 555-0707",
                "website": "https://holistichealth.example.com",
                "hours": "Mon-Fri: 9AM-7PM",
                "rating": 4.5,
                "amenities": json.dumps(["acupuncture", "massage therapy", "nutrition", "chiropractic"])
            },
            {
                "name": "Green Bowl Cafe",
                "category": "healthy_restaurant",
                "description": "Casual eatery known for fresh salads, grain bowls, and cold-pressed juices.",
                "address": "567 Health Food Street",
                "latitude": 40.7140,
                "longitude": -74.0070,
                "phone": "+1 555-0808",
                "website": "https://greenbowl.example.com",
                "hours": "Mon-Sat: 8AM-8PM, Sun: 9AM-6PM",
                "rating": 4.6,
                "amenities": json.dumps(["salads", "grain bowls", "juices", "takeout", "delivery"])
            }
        ]
        
        for loc in sample_locations:
            cursor.execute('''
                INSERT INTO locations (name, category, description, address, latitude, longitude, phone, website, hours, rating, amenities)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (loc["name"], loc["category"], loc["description"], loc["address"],
                  loc["latitude"], loc["longitude"], loc["phone"], loc["website"],
                  loc["hours"], loc["rating"], loc["amenities"]))
    
    conn.commit()
    conn.close()

def get_all_locations():
    """Get all locations from the database."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM locations')
    locations = cursor.fetchall()
    conn.close()
    return [dict(loc) for loc in locations]

def get_locations_by_category(category):
    """Get locations filtered by category."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM locations WHERE category = ?', (category,))
    locations = cursor.fetchall()
    conn.close()
    return [dict(loc) for loc in locations]

def search_locations(query):
    """Search locations by name or description."""
    conn = get_db_connection()
    cursor = conn.cursor()
    search_term = f'%{query}%'
    cursor.execute('''
        SELECT * FROM locations 
        WHERE name LIKE ? OR description LIKE ? OR address LIKE ?
    ''', (search_term, search_term, search_term))
    locations = cursor.fetchall()
    conn.close()
    return [dict(loc) for loc in locations]

def get_location_by_id(location_id):
    """Get a specific location by ID."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM locations WHERE id = ?', (location_id,))
    location = cursor.fetchone()
    conn.close()
    return dict(location) if location else None

def get_locations_summary():
    """Get a summary of all locations for the chatbot."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT id, name, category, description, address, rating, hours FROM locations')
    locations = cursor.fetchall()
    conn.close()
    
    summary = []
    for loc in locations:
        summary.append({
            "id": loc["id"],
            "name": loc["name"],
            "category": loc["category"],
            "description": loc["description"],
            "address": loc["address"],
            "rating": loc["rating"],
            "hours": loc["hours"]
        })
    return summary

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully!")
