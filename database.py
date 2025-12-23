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
                "name": "Gold's Gym Amman",
                "category": "gym",
                "description": "Premier fitness center with state-of-the-art equipment, personal trainers, and group fitness classes.",
                "address": "Downtown Amman, Jordan Valley Street",
                "latitude": 31.9454,
                "longitude": 35.9284,
                "phone": "+962 6 463 8000",
                "website": "https://goldsgym.jo",
                "hours": "Mon-Fri: 6AM-10PM, Sat-Sun: 8AM-9PM",
                "rating": 4.5,
                "amenities": json.dumps(["weights", "cardio", "pool", "sauna", "personal training"])
            },
            {
                "name": "Dead Sea Walking Trail",
                "category": "walking_path",
                "description": "Scenic 8km trail along the Dead Sea with stunning views and rest areas, lowest point on Earth.",
                "address": "Dead Sea, Jericho Road",
                "latitude": 31.5000,
                "longitude": 35.5000,
                "phone": "+962 5 356 5555",
                "website": "https://deadsearesort.jo",
                "hours": "Open 24 hours",
                "rating": 4.9,
                "amenities": json.dumps(["benches", "water fountains", "restrooms", "scenic views", "parking"])
            },
            {
                "name": "Al-Amal Medical Center",
                "category": "health_center",
                "description": "Modern health center providing comprehensive medical checkups, sports medicine, and rehabilitation.",
                "address": "Abdoun Circle, Amman",
                "latitude": 31.9500,
                "longitude": 35.8600,
                "phone": "+962 6 593 6000",
                "website": "https://alamalhealth.jo",
                "hours": "Mon-Fri: 8AM-7PM, Sat: 9AM-2PM",
                "rating": 4.6,
                "amenities": json.dumps(["sports medicine", "physical therapy", "orthopedics", "ultrasound"])
            },
            {
                "name": "Zahra Restaurant Amman",
                "category": "healthy_restaurant",
                "description": "Traditional Jordanian cuisine with healthy options, fresh vegetables, and grilled specialties.",
                "address": "Rainbow Street, Jabal Amman",
                "latitude": 31.9380,
                "longitude": 35.9320,
                "phone": "+962 6 465 3020",
                "website": "https://zahrarestaurant.jo",
                "hours": "Mon-Sun: 11AM-11PM",
                "rating": 4.7,
                "amenities": json.dumps(["organic vegetables", "grilled items", "fresh juices", "dine-in", "takeout"])
            },
            {
                "name": "Hussein Youth City Sports Complex",
                "category": "sports_facility",
                "description": "Olympic-standard sports facility with swimming pools, basketball courts, and athletic tracks.",
                "address": "Zarka Street, Amman",
                "latitude": 31.9600,
                "longitude": 35.8700,
                "phone": "+962 6 568 0000",
                "website": "https://husseinutc.jo",
                "hours": "Mon-Fri: 6AM-9PM, Sat-Sun: 7AM-8PM",
                "rating": 4.4,
                "amenities": json.dumps(["swimming pool", "basketball", "track", "volleyball", "memberships"])
            },
            {
                "name": "Zen Yoga Studio Amman",
                "category": "gym",
                "description": "Tranquil yoga and wellness center offering yoga classes, pilates, and meditation sessions.",
                "address": "Sweifieh, Amman",
                "latitude": 31.9700,
                "longitude": 35.8400,
                "phone": "+962 6 593 2000",
                "website": "https://zenyogajo.com",
                "hours": "Mon-Sun: 6AM-9PM",
                "rating": 4.8,
                "amenities": json.dumps(["yoga classes", "pilates", "meditation", "workshops", "private sessions"])
            },
            {
                "name": "Petra Sports Club",
                "category": "sports_facility",
                "description": "Multi-sport facility featuring tennis courts, squash courts, and a modern gym facility.",
                "address": "Airport Road, Amman",
                "latitude": 31.9250,
                "longitude": 35.9150,
                "phone": "+962 6 487 6000",
                "website": "https://petrasportclub.jo",
                "hours": "Mon-Sun: 7AM-10PM",
                "rating": 4.3,
                "amenities": json.dumps(["tennis", "squash", "gym", "swimming", "restaurant", "memberships"])
            },
            {
                "name": "Ajloun Forest Reserve Trail",
                "category": "walking_path",
                "description": "Beautiful 12km nature trail through pine forests with panoramic views of the Jordan Valley.",
                "address": "Ajloun, North Jordan",
                "latitude": 32.3400,
                "longitude": 35.7800,
                "phone": "+962 2 641 0026",
                "website": "https://ajloununesco.jo",
                "hours": "Sunrise to Sunset",
                "rating": 4.8,
                "amenities": json.dumps(["hiking trails", "picnic areas", "visitor center", "bird watching", "parking"])
            },
            {
                "name": "Royal Care Medical Center",
                "category": "health_center",
                "description": "State-of-the-art medical facility offering holistic health services and wellness programs.",
                "address": "Shmeisani, Amman",
                "latitude": 31.9450,
                "longitude": 35.8900,
                "phone": "+962 6 569 8000",
                "website": "https://royalcarehealth.jo",
                "hours": "Mon-Fri: 8AM-8PM, Sat: 9AM-3PM",
                "rating": 4.7,
                "amenities": json.dumps(["general medicine", "cardiology", "nutrition", "physical therapy", "dental"])
            },
            {
                "name": "Organic Kitchen Cafe",
                "category": "healthy_restaurant",
                "description": "Farm-to-table cafe serving organic salads, smoothies, and health-conscious Jordanian fusion cuisine.",
                "address": "Jabal Lweibdeh, Amman",
                "latitude": 31.9520,
                "longitude": 35.9480,
                "phone": "+962 6 464 4400",
                "website": "https://organickitchenjo.com",
                "hours": "Mon-Sat: 8AM-8PM, Sun: 9AM-6PM",
                "rating": 4.8,
                "amenities": json.dumps(["organic produce", "vegan options", "fresh juices", "salads", "smoothie bar", "wifi"])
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
