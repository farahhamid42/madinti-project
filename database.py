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
            country TEXT DEFAULT 'Jordan',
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
                "country": "Jordan",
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
                "name": "Vega Fitness Jordan",
                "category": "gym",
                "country": "Jordan",
                "description": "High-energy gym with crossfit and functional training areas.",
                "address": "Abdali Boulevard, Amman",
                "latitude": 31.9610,
                "longitude": 35.9080,
                "phone": "+962 6 565 1234",
                "website": "https://vegafitness.jo",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.7,
                "amenities": json.dumps(["crossfit", "yoga", "boxing"])
            },
            {
                "name": "Jordan University Stadium Track",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Professional athletic track open for public walking and jogging.",
                "address": "University of Jordan, Amman",
                "latitude": 32.0150,
                "longitude": 35.8750,
                "phone": "+962 6 535 5000",
                "website": "https://ju.edu.jo",
                "hours": "Daily: 5AM-9AM, 4PM-10PM",
                "rating": 4.6,
                "amenities": json.dumps(["track", "lighting", "safe"])
            },
            {
                "name": "Kite Health Center",
                "category": "health_center",
                "country": "Jordan",
                "description": "Specialized physiotherapy and sports recovery center.",
                "address": "Khalda, Amman",
                "latitude": 31.9850,
                "longitude": 35.8500,
                "phone": "+962 6 553 4455",
                "website": "https://kitehealth.jo",
                "hours": "Sat-Thu: 9AM-8PM",
                "rating": 4.8,
                "amenities": json.dumps(["physiotherapy", "massage", "rehab"])
            },
            {
                "name": "Wild Jordan Center Cafe",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Eco-friendly cafe serving healthy, organic local dishes with a view.",
                "address": "Jabal Amman, Othman Bin Affan St",
                "latitude": 31.9510,
                "longitude": 35.9350,
                "phone": "+962 6 463 3542",
                "website": "http://wildjordancenter.com",
                "hours": "Daily: 9AM-11PM",
                "rating": 4.7,
                "amenities": json.dumps(["organic", "view", "vegan options"])
            },
            {
                "name": "Hussein Youth City Sports Complex",
                "category": "sports_facility",
                "country": "Jordan",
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
                "name": "Dead Sea Walking Trail",
                "category": "walking_path",
                "country": "Jordan",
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
                "country": "Jordan",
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
                "country": "Jordan",
                "description": "Traditional Jordanian cuisine with healthy options, fresh vegetables, and grilled specialties.",
                "address": "Rainbow Street, Jabal Amman",
                "latitude": 31.9380,
                "longitude": 35.9320,
                "phone": "+962 6 465 3020",
                "website": "https://zahrarestaurant.jo",
                "hours": "Mon-Sun: 11AM-11PM",
                "rating": 4.7,
                "amenities": json.dumps(["organic vegetables", "grilled items", "fresh juices", "dine-in", "takeout"])
            }
        ]
        
        for loc in sample_locations:
            cursor.execute('''
                INSERT INTO locations (name, category, country, description, address, latitude, longitude, phone, website, hours, rating, amenities)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (loc["name"], loc["category"], loc["country"], loc["description"], loc["address"],
                  loc["latitude"], loc["longitude"], loc["phone"], loc["website"],
                  loc["hours"], loc["rating"], loc["amenities"]))
    
    conn.commit()
    conn.close()

def get_all_locations(country=None):
    """Get all locations from the database, optionally filtered by country."""
    conn = get_db_connection()
    cursor = conn.cursor()
    if country:
        cursor.execute('SELECT * FROM locations WHERE country = ?', (country,))
    else:
        cursor.execute('SELECT * FROM locations')
    locations = cursor.fetchall()
    conn.close()
    return [dict(loc) for loc in locations]

def get_locations_by_category(category, country=None):
    """Get locations filtered by category and optionally by country."""
    conn = get_db_connection()
    cursor = conn.cursor()
    if country:
        cursor.execute('SELECT * FROM locations WHERE category = ? AND country = ?', (category, country))
    else:
        cursor.execute('SELECT * FROM locations WHERE category = ?', (category,))
    locations = cursor.fetchall()
    conn.close()
    return [dict(loc) for loc in locations]

def get_all_countries():
    """Get all unique countries from locations."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT DISTINCT country FROM locations ORDER BY country')
    countries = cursor.fetchall()
    conn.close()
    return [row['country'] for row in countries]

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
