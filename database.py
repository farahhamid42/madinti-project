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
                "name": "Fitness First Abdali",
                "category": "gym",
                "country": "Jordan",
                "description": "Premium fitness center with modern equipment, group classes, and personal training services.",
                "address": "The Boulevard, Abdali, Amman",
                "latitude": 31.9575,
                "longitude": 35.9103,
                "phone": "+962 6 460 2222",
                "website": "https://fitnessfirstme.com",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.6,
                "amenities": json.dumps(["weights", "cardio", "group classes", "personal training", "locker rooms"])
            },
            {
                "name": "Oxygen Gym Sweifieh",
                "category": "gym",
                "country": "Jordan",
                "description": "Popular gym chain with excellent facilities and trained staff.",
                "address": "Sweifieh Village, Amman",
                "latitude": 31.9559,
                "longitude": 35.8569,
                "phone": "+962 6 585 5588",
                "website": "https://oxygengym.jo",
                "hours": "Mon-Sun: 6AM-12AM",
                "rating": 4.5,
                "amenities": json.dumps(["weights", "cardio", "swimming pool", "sauna"])
            },
            {
                "name": "Gold's Gym Mecca Mall",
                "category": "gym",
                "country": "Jordan",
                "description": "World-renowned fitness brand with state-of-the-art equipment and certified trainers.",
                "address": "Mecca Mall, Mecca Street, Amman",
                "latitude": 31.9715,
                "longitude": 35.8445,
                "phone": "+962 6 552 8888",
                "website": "https://goldsgym.jo",
                "hours": "Mon-Fri: 6AM-11PM, Sat-Sun: 8AM-10PM",
                "rating": 4.7,
                "amenities": json.dumps(["weights", "cardio", "spinning", "crossfit", "personal training"])
            },
            {
                "name": "Hive Fit Nation",
                "category": "gym",
                "country": "Jordan",
                "description": "Jordan's largest gym with separate men's and women's sections, 150+ machines, pools, and premium facilities.",
                "address": "Abdullah Ghosheh St., Behind McDonalds, Amman",
                "latitude": 31.9612,
                "longitude": 35.8891,
                "phone": "+962 6 581 4040",
                "website": "https://www.hivefitnation.com",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.8,
                "amenities": json.dumps(["weights", "cardio", "swimming pool", "separate sections", "group classes", "sauna"])
            },
            {
                "name": "Rizeup Sports Complex",
                "category": "gym",
                "country": "Jordan",
                "description": "High-tech sports complex with Les Mills studios, MMA training, squash courts, and Olympic pools.",
                "address": "King Hussein Business Park, King Abdullah II St., Amman",
                "latitude": 31.9834,
                "longitude": 35.8512,
                "phone": "+962 6 500 0000",
                "website": "https://rizeupgym.com",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.7,
                "amenities": json.dumps(["weights", "cardio", "MMA", "squash", "swimming pool", "Les Mills"])
            },
            {
                "name": "Quicksand Gym",
                "category": "gym",
                "country": "Jordan",
                "description": "Community-focused gym with 100+ weekly classes including CrossFit, spin, kickboxing, and yoga.",
                "address": "Pr. Hashim St 61, Amman",
                "latitude": 31.9523,
                "longitude": 35.9112,
                "phone": "+962 7 7848 4484",
                "website": "https://myquicksand.com",
                "hours": "Mon-Sun: 6AM-10PM",
                "rating": 4.6,
                "amenities": json.dumps(["CrossFit", "spin", "kickboxing", "yoga", "group classes", "community"])
            },
            {
                "name": "Magma Lifestyle & Fitness Center",
                "category": "gym",
                "country": "Jordan",
                "description": "Upscale 4-floor wellness destination with DNA-based training, nutrition consults, and premium facilities.",
                "address": "Abdoun, Amman",
                "latitude": 31.9489,
                "longitude": 35.8834,
                "phone": "+962 6 592 0000",
                "website": "https://www.magmalifestyle.com",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.8,
                "amenities": json.dumps(["weights", "cardio", "spa", "nutrition", "personal training", "luxury"])
            },
            {
                "name": "Elite One Gym",
                "category": "gym",
                "country": "Jordan",
                "description": "Premium fitness center in Abdoun with modern equipment and professional trainers.",
                "address": "Hisham Al Hijjawi St., Abdoun, Amman",
                "latitude": 31.9534,
                "longitude": 35.8756,
                "phone": "+962 6 593 1111",
                "website": "https://eliteonegym.com",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.5,
                "amenities": json.dumps(["weights", "cardio", "personal training", "group classes"])
            },
            {
                "name": "CrossFit Crescent",
                "category": "gym",
                "country": "Jordan",
                "description": "Dedicated CrossFit box with certified coaches and competitive training programs.",
                "address": "Near 8th Circle, Amman",
                "latitude": 31.9478,
                "longitude": 35.8623,
                "phone": "+962 7 9999 1234",
                "website": "",
                "hours": "Mon-Sat: 6AM-9PM",
                "rating": 4.6,
                "amenities": json.dumps(["CrossFit", "Olympic lifting", "coaching", "competitions"])
            },
            {
                "name": "Vy Health Club",
                "category": "gym",
                "country": "Jordan",
                "description": "Luxury health club with semi-Olympic pool, luxe recovery facilities, and premium atmosphere.",
                "address": "Shmeisani, Amman",
                "latitude": 31.9698,
                "longitude": 35.9034,
                "phone": "+962 6 568 0000",
                "website": "",
                "hours": "Mon-Sun: 6AM-10PM",
                "rating": 4.7,
                "amenities": json.dumps(["swimming pool", "spa", "sauna", "weights", "cardio", "luxury"])
            },
            {
                "name": "King Hussein Park",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Beautiful public park with walking and jogging paths, green spaces, and family areas.",
                "address": "King Hussein Park, Dabouq, Amman",
                "latitude": 31.9847,
                "longitude": 35.8297,
                "phone": "+962 6 541 0000",
                "website": "",
                "hours": "Daily: 6AM-10PM",
                "rating": 4.8,
                "amenities": json.dumps(["walking paths", "jogging track", "playground", "gardens", "parking"])
            },
            {
                "name": "Al-Hussein Sports City Track",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Professional athletic track in a major sports complex, open for public jogging.",
                "address": "Al-Hussein Sports City, Amman",
                "latitude": 31.9567,
                "longitude": 35.9451,
                "phone": "+962 6 560 1000",
                "website": "",
                "hours": "Daily: 5AM-10PM",
                "rating": 4.6,
                "amenities": json.dumps(["athletic track", "lighting", "safe environment", "restrooms"])
            },
            {
                "name": "Amman Waves Corniche",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Scenic walking path along Amman Waves water park with beautiful views.",
                "address": "Airport Road, Amman",
                "latitude": 31.8678,
                "longitude": 35.9842,
                "phone": "+962 6 416 5555",
                "website": "",
                "hours": "Open 24 hours",
                "rating": 4.4,
                "amenities": json.dumps(["walking path", "scenic views", "benches", "parking"])
            },
            {
                "name": "King of Bahrain Forest",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Beautiful forest park with 4km loop trail, perfect for running and nature walks.",
                "address": "Ghamadan Area, Southern Amman",
                "latitude": 31.8912,
                "longitude": 35.9234,
                "phone": "",
                "website": "",
                "hours": "Daily: 6AM-8PM",
                "rating": 4.5,
                "amenities": json.dumps(["nature trails", "forest", "running loop", "fresh air"])
            },
            {
                "name": "Wasfi Al Tal Forest",
                "category": "walking_path",
                "country": "Jordan",
                "description": "National park with 13km trails through rolling hills, ideal for trail running and hiking.",
                "address": "Outskirts of Amman",
                "latitude": 31.9234,
                "longitude": 35.7845,
                "phone": "",
                "website": "",
                "hours": "Daily: 6AM-6PM",
                "rating": 4.7,
                "amenities": json.dumps(["hiking trails", "hills", "nature", "challenging terrain"])
            },
            {
                "name": "Amman National Park",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Vast natural area with trails through old trees, perfect for hiking and biking.",
                "address": "20 minutes from city center, Amman",
                "latitude": 31.9123,
                "longitude": 35.8456,
                "phone": "",
                "website": "",
                "hours": "Daily: 6AM-7PM",
                "rating": 4.6,
                "amenities": json.dumps(["hiking", "biking", "nature trails", "old trees", "clean air"])
            },
            {
                "name": "Rainbow Street Walking Path",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Historic street in Jabal Amman perfect for evening walks with cafes and shops.",
                "address": "Rainbow Street, Jabal Amman",
                "latitude": 31.9512,
                "longitude": 35.9298,
                "phone": "",
                "website": "",
                "hours": "Open 24 hours",
                "rating": 4.5,
                "amenities": json.dumps(["historic area", "cafes", "shops", "city views", "culture"])
            },
            {
                "name": "Amman International Stadium",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Major stadium hosting international football matches and athletics events.",
                "address": "Al-Hussein Sports City, Amman",
                "latitude": 31.9567,
                "longitude": 35.9451,
                "phone": "+962 6 560 1000",
                "website": "",
                "hours": "Event-based",
                "rating": 4.5,
                "amenities": json.dumps(["football", "athletics", "seating", "parking", "facilities"])
            },
            {
                "name": "Sports City Swimming Pool",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Indoor Olympic swimming pool with women-only hours and aerobics classes.",
                "address": "Al-Hussein Sports City, Amman",
                "latitude": 31.9578,
                "longitude": 35.9445,
                "phone": "+962 6 560 2000",
                "website": "",
                "hours": "Daily: 6AM-10PM",
                "rating": 4.4,
                "amenities": json.dumps(["Olympic pool", "women hours", "aerobics", "lessons"])
            },
            {
                "name": "Orthodox Club Sports Center",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Multi-sport club with swimming pool, basketball courts, tennis, and gym.",
                "address": "18 Bashir Khair St, Abdoun, Amman",
                "latitude": 31.9523,
                "longitude": 35.8789,
                "phone": "+962 6 592 4444",
                "website": "",
                "hours": "Mon-Sun: 6AM-10PM",
                "rating": 4.6,
                "amenities": json.dumps(["swimming pool", "basketball", "tennis", "gym", "multi-sport"])
            },
            {
                "name": "Arena Swimming Pool - AAU",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Olympic-sized pool at Al-Ahliyya University with kids pool and monthly subscriptions.",
                "address": "Al Salt Road, Amman",
                "latitude": 32.0123,
                "longitude": 35.8234,
                "phone": "+962 6 533 0000",
                "website": "https://www.ammanu.edu.jo/arena",
                "hours": "Daily: 7AM-9PM",
                "rating": 4.5,
                "amenities": json.dumps(["Olympic pool", "kids pool", "lessons", "subscriptions"])
            },
            {
                "name": "Khawarizmi Club",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Indoor sports club with swimming pool, fair pricing, and subscription options.",
                "address": "Amman",
                "latitude": 31.9634,
                "longitude": 35.9123,
                "phone": "+962 6 555 8888",
                "website": "",
                "hours": "Daily: 6AM-10PM",
                "rating": 4.3,
                "amenities": json.dumps(["swimming pool", "gym", "affordable", "subscriptions"])
            },
            {
                "name": "Al-Faisaly Sports Club",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Historic football club with training facilities and youth programs.",
                "address": "Amman",
                "latitude": 31.9545,
                "longitude": 35.9367,
                "phone": "+962 6 560 3333",
                "website": "",
                "hours": "Daily: 8AM-8PM",
                "rating": 4.4,
                "amenities": json.dumps(["football", "training", "youth programs", "coaching"])
            },
            {
                "name": "Jordan Hospital",
                "category": "health_center",
                "country": "Jordan",
                "description": "Leading private hospital with comprehensive medical services and specialized departments.",
                "address": "Queen Noor Street, Amman",
                "latitude": 31.9641,
                "longitude": 35.8762,
                "phone": "+962 6 560 8080",
                "website": "https://jordanhospital.com",
                "hours": "24/7 Emergency, Clinics: 8AM-8PM",
                "rating": 4.7,
                "amenities": json.dumps(["emergency", "specialists", "lab", "radiology", "pharmacy"])
            },
            {
                "name": "Specialty Hospital",
                "category": "health_center",
                "country": "Jordan",
                "description": "Modern hospital offering specialized medical care and advanced treatments.",
                "address": "Shmeisani, Amman",
                "latitude": 31.9721,
                "longitude": 35.9028,
                "phone": "+962 6 560 1111",
                "website": "https://specialty-hospital.com",
                "hours": "24/7 Emergency, Clinics: 8AM-6PM",
                "rating": 4.6,
                "amenities": json.dumps(["emergency", "surgery", "cardiology", "orthopedics"])
            },
            {
                "name": "PhysioFirst Rehabilitation",
                "category": "health_center",
                "country": "Jordan",
                "description": "Specialized physiotherapy and sports rehabilitation center with expert therapists.",
                "address": "Abdoun, Amman",
                "latitude": 31.9467,
                "longitude": 35.8912,
                "phone": "+962 6 592 7777",
                "website": "",
                "hours": "Sat-Thu: 8AM-8PM",
                "rating": 4.8,
                "amenities": json.dumps(["physiotherapy", "sports rehab", "massage", "hydrotherapy"])
            },
            {
                "name": "Wild Jordan Cafe",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Eco-friendly cafe by RSCN serving organic local dishes with stunning city views.",
                "address": "Othman Bin Affan Street, Jabal Amman",
                "latitude": 31.9505,
                "longitude": 35.9341,
                "phone": "+962 6 463 3542",
                "website": "https://www.rscn.org.jo",
                "hours": "Daily: 9AM-12AM",
                "rating": 4.8,
                "amenities": json.dumps(["organic", "vegan options", "city view", "local cuisine"])
            },
            {
                "name": "Shams El Balad",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Farm-to-table restaurant serving fresh, locally sourced healthy Mediterranean cuisine.",
                "address": "Rainbow Street, Jabal Amman",
                "latitude": 31.9527,
                "longitude": 35.9322,
                "phone": "+962 6 461 6800",
                "website": "",
                "hours": "Daily: 8AM-11PM",
                "rating": 4.7,
                "amenities": json.dumps(["organic", "fresh juices", "vegetarian", "breakfast"])
            },
            {
                "name": "Levant Restaurant & Lounge",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Upscale healthy dining with Mediterranean and Middle Eastern cuisine options.",
                "address": "Abdoun Circle, Amman",
                "latitude": 31.9445,
                "longitude": 35.8897,
                "phone": "+962 6 592 3456",
                "website": "",
                "hours": "Daily: 12PM-12AM",
                "rating": 4.5,
                "amenities": json.dumps(["grilled options", "salads", "fresh seafood", "fine dining"])
            },
            {
                "name": "Orthodox Club Sports Complex",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Multi-sport facility with tennis courts, swimming pool, and fitness center.",
                "address": "Jabal Al-Weibdeh, Amman",
                "latitude": 31.9589,
                "longitude": 35.9234,
                "phone": "+962 6 461 2222",
                "website": "",
                "hours": "Daily: 6AM-10PM",
                "rating": 4.5,
                "amenities": json.dumps(["tennis", "swimming pool", "gym", "restaurant"])
            },
            {
                "name": "Al-Faisaly Sports Club",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Historic sports club with football facilities, basketball courts, and training grounds.",
                "address": "Jabal Al-Hussein, Amman",
                "latitude": 31.9631,
                "longitude": 35.9198,
                "phone": "+962 6 465 8888",
                "website": "",
                "hours": "Daily: 7AM-10PM",
                "rating": 4.6,
                "amenities": json.dumps(["football", "basketball", "training facilities", "youth programs"])
            },
            {
                "name": "Amman Bouldering Gym",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Indoor climbing and bouldering facility for all skill levels.",
                "address": "Dabouq, Amman",
                "latitude": 31.9812,
                "longitude": 35.8534,
                "phone": "+962 7 9555 1234",
                "website": "",
                "hours": "Mon-Sun: 10AM-10PM",
                "rating": 4.7,
                "amenities": json.dumps(["bouldering walls", "climbing courses", "equipment rental", "coaching"])
            },
            {
                "name": "Wadi Rum Desert Camp",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Stunning desert landscape with guided hiking trails and scenic walks through red sand dunes.",
                "address": "Wadi Rum, Aqaba Governorate",
                "latitude": 29.5722,
                "longitude": 35.4195,
                "phone": "+962 3 201 8867",
                "website": "",
                "hours": "Open 24 hours (guided tours available)",
                "rating": 4.9,
                "amenities": json.dumps(["hiking trails", "desert camping", "guided tours", "scenic views"])
            },
            {
                "name": "Petra Trail",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Historic walking trails through the ancient city of Petra, a UNESCO World Heritage Site.",
                "address": "Petra Archaeological Park, Wadi Musa",
                "latitude": 30.3285,
                "longitude": 35.4444,
                "phone": "+962 3 215 6020",
                "website": "https://visitpetra.jo",
                "hours": "Daily: 6AM-6PM (summer), 6AM-4PM (winter)",
                "rating": 4.9,
                "amenities": json.dumps(["historic sites", "guided tours", "hiking", "photo spots"])
            },
            {
                "name": "Aqaba Sports Club",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Waterfront sports facility with beach activities, diving, and water sports.",
                "address": "South Beach, Aqaba",
                "latitude": 29.5167,
                "longitude": 35.0000,
                "phone": "+962 3 201 4567",
                "website": "",
                "hours": "Daily: 7AM-8PM",
                "rating": 4.5,
                "amenities": json.dumps(["beach access", "diving", "water sports", "beach volleyball"])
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
