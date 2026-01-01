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
                "name": "Fitness First Abdoun",
                "category": "gym",
                "country": "Jordan",
                "description": "Premium fitness center with modern equipment, group classes, and personal training services.",
                "address": "Saed Abdo Shammout St. 28, Abdoun, Amman",
                "latitude": 31.941589,
                "longitude": 35.884463,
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
                "latitude": 31.954722,
                "longitude": 35.864167,
                "phone": "+962 6 585 5588",
                "website": "",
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
                "latitude": 31.977631,
                "longitude": 35.843258,
                "phone": "+962 6 552 8888",
                "website": "",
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
                "address": "King Hussein Business Park, Building 22, Amman",
                "latitude": 31.971168,
                "longitude": 35.8330726,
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
                "address": "Prince Hashim Street 61, Abdoun, Amman",
                "latitude": 31.9425,
                "longitude": 35.8888,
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
                "address": "Ahmad Fawzi Street, Abdoun, Amman",
                "latitude": 31.9425,
                "longitude": 35.8888,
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
                "address": "King Abdullah II St., Dabouq, Amman",
                "latitude": 31.9800,
                "longitude": 35.8700,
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
                "address": "Al-Hussein Sports City, Queen Rania Street, Amman",
                "latitude": 31.98513,
                "longitude": 35.90275,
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
                "address": "Al-Hussein Sports City, Queen Rania Street, Amman",
                "latitude": 31.985278,
                "longitude": 35.9025,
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
                "name": "Lifetime Fitness Aqaba",
                "category": "gym",
                "country": "Jordan",
                "description": "Premium bodybuilding gym in Aqaba with modern equipment and personal training.",
                "address": "Al Iskandariyya Street, 5th Area, Aqaba",
                "latitude": 29.52667,
                "longitude": 35.00778,
                "phone": "+962 79 706 6675",
                "website": "",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.5,
                "amenities": json.dumps(["weights", "cardio", "personal training", "bodybuilding"])
            },
            {
                "name": "HIGH FIT Aqaba",
                "category": "gym",
                "country": "Jordan",
                "description": "Modern fitness center in Aqaba with full gym facilities.",
                "address": "8th Area, Aqaba",
                "latitude": 29.5320,
                "longitude": 35.0063,
                "phone": "+962 3 203 0088",
                "website": "",
                "hours": "Mon-Sun: 6AM-10PM",
                "rating": 4.4,
                "amenities": json.dumps(["weights", "cardio", "group classes"])
            },
            {
                "name": "Princess Fitness Center",
                "category": "gym",
                "country": "Jordan",
                "description": "Women-only fitness center in Aqaba with dedicated facilities.",
                "address": "5th Residential Area, Rohan Hijab Building, Aqaba",
                "latitude": 29.5289,
                "longitude": 35.0056,
                "phone": "+962 3 201 4414",
                "website": "",
                "hours": "Mon-Sun: 7AM-10PM",
                "rating": 4.6,
                "amenities": json.dumps(["women only", "weights", "cardio", "group classes"])
            },
            {
                "name": "Golden Gym Aqaba",
                "category": "gym",
                "country": "Jordan",
                "description": "Popular gym with personal coaching and bodybuilding focus.",
                "address": "Aqaba City Center",
                "latitude": 29.52667,
                "longitude": 35.00778,
                "phone": "+962 79 099 3334",
                "website": "",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.3,
                "amenities": json.dumps(["weights", "personal coaching", "bodybuilding"])
            },
            {
                "name": "Oxygen Gym Irbid",
                "category": "gym",
                "country": "Jordan",
                "description": "Highest-rated gym in Irbid with variety of classes and friendly staff.",
                "address": "Irbid City Center",
                "latitude": 32.556956,
                "longitude": 35.847909,
                "phone": "+962 2 724 5555",
                "website": "",
                "hours": "Mon-Sun: 6AM-11PM",
                "rating": 4.8,
                "amenities": json.dumps(["weights", "cardio", "group classes", "clean environment"])
            },
            {
                "name": "Matrix Gym Irbid",
                "category": "gym",
                "country": "Jordan",
                "description": "Popular fitness club near Irbid city center with modern equipment.",
                "address": "Central Irbid",
                "latitude": 32.5550,
                "longitude": 35.8500,
                "phone": "+962 2 725 0000",
                "website": "",
                "hours": "Mon-Sun: 6AM-10PM",
                "rating": 4.7,
                "amenities": json.dumps(["weights", "cardio", "personal training"])
            },
            {
                "name": "Platinum Gym Irbid",
                "category": "gym",
                "country": "Jordan",
                "description": "Mixed gym with InBody scans and group classes in Irbid City Centre.",
                "address": "Irbid City Centre, 3rd Floor",
                "latitude": 32.5560,
                "longitude": 35.8480,
                "phone": "+962 785 489 999",
                "website": "",
                "hours": "Mon-Sun: 7AM-11PM",
                "rating": 4.5,
                "amenities": json.dumps(["weights", "cardio", "InBody scan", "group classes"])
            },
            {
                "name": "Ultra Gym Irbid",
                "category": "gym",
                "country": "Jordan",
                "description": "Well-equipped gym on the outskirts of Irbid.",
                "address": "Irbid",
                "latitude": 32.5520,
                "longitude": 35.8520,
                "phone": "+962 2 726 0000",
                "website": "",
                "hours": "Mon-Sun: 6AM-10PM",
                "rating": 4.7,
                "amenities": json.dumps(["weights", "cardio", "spacious"])
            },
            {
                "name": "Petra Archaeological Park",
                "category": "walking_path",
                "country": "Jordan",
                "description": "UNESCO World Heritage Site with stunning hiking trails through ancient Nabataean city.",
                "address": "Petra, Wadi Musa",
                "latitude": 30.3226,
                "longitude": 35.4516,
                "phone": "+962 3 215 6044",
                "website": "https://www.visitpetra.jo",
                "hours": "Daily: 6AM-6PM (Summer), 6AM-4PM (Winter)",
                "rating": 4.9,
                "amenities": json.dumps(["hiking trails", "historic site", "Treasury", "Monastery", "guides available"])
            },
            {
                "name": "Petra Monastery Trail",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Challenging 800-step trail leading to the spectacular Ad Deir Monastery.",
                "address": "Petra Archaeological Park, Wadi Musa",
                "latitude": 30.3285,
                "longitude": 35.4350,
                "phone": "",
                "website": "",
                "hours": "Daily: 6AM-5PM",
                "rating": 4.8,
                "amenities": json.dumps(["800 steps", "panoramic views", "historic monastery", "challenging"])
            },
            {
                "name": "Wadi Rum Protected Area",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Mars-like desert landscape with spectacular hiking trails through sandstone formations.",
                "address": "Wadi Rum Village, Aqaba Governorate",
                "latitude": 29.6397,
                "longitude": 35.4340,
                "phone": "+962 3 209 0600",
                "website": "",
                "hours": "Daily: Sunrise-Sunset",
                "rating": 4.9,
                "amenities": json.dumps(["desert hiking", "rock formations", "Bedouin guides", "camping"])
            },
            {
                "name": "Lawrence Spring Trail",
                "category": "walking_path",
                "country": "Jordan",
                "description": "5km hiking trail to natural spring with panoramic desert views in Wadi Rum.",
                "address": "Wadi Rum Protected Area",
                "latitude": 29.5726,
                "longitude": 35.4186,
                "phone": "",
                "website": "",
                "hours": "Daily: Sunrise-Sunset",
                "rating": 4.7,
                "amenities": json.dumps(["natural spring", "desert views", "moderate difficulty", "3-4 hours"])
            },
            {
                "name": "Burdah Rock Bridge Trail",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Popular hiking trail to spectacular natural rock arch in Wadi Rum.",
                "address": "Wadi Rum Protected Area",
                "latitude": 29.5580,
                "longitude": 35.4250,
                "phone": "",
                "website": "",
                "hours": "Daily: Sunrise-Sunset",
                "rating": 4.8,
                "amenities": json.dumps(["rock bridge", "scrambling", "natural arch", "guide recommended"])
            },
            {
                "name": "Dead Sea Beach Walk",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Scenic beach promenade along the lowest point on Earth with stunning views.",
                "address": "Dead Sea, Jordan Valley",
                "latitude": 31.5329,
                "longitude": 35.4856,
                "phone": "",
                "website": "",
                "hours": "Open 24 hours",
                "rating": 4.6,
                "amenities": json.dumps(["beach walking", "scenic views", "lowest point on Earth", "resorts nearby"])
            },
            {
                "name": "Mujib Nature Reserve Trail",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Adventure canyon walk through spectacular wadi near the Dead Sea.",
                "address": "Mujib Biosphere Reserve, Dead Sea Highway",
                "latitude": 31.4595,
                "longitude": 35.5707,
                "phone": "+962 7 9720 3888",
                "website": "https://www.rscn.org.jo",
                "hours": "Daily: 8AM-4PM (Apr-Oct only)",
                "rating": 4.7,
                "amenities": json.dumps(["canyon walk", "water trail", "adventure", "swimming", "nature reserve"])
            },
            {
                "name": "Dana Biosphere Reserve",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Jordan's largest nature reserve with hiking trails through diverse landscapes.",
                "address": "Dana Village, Tafilah",
                "latitude": 30.674193,
                "longitude": 35.608372,
                "phone": "+962 3 227 0497",
                "website": "https://www.rscn.org.jo",
                "hours": "Daily: 7AM-5PM",
                "rating": 4.8,
                "amenities": json.dumps(["hiking", "wildlife", "nature reserve", "eco-lodge", "scenic views"])
            },
            {
                "name": "Ajloun Forest Reserve",
                "category": "walking_path",
                "country": "Jordan",
                "description": "Beautiful forest trails in northern Jordan with Mediterranean landscape.",
                "address": "Ajloun Governorate",
                "latitude": 32.3912,
                "longitude": 35.7533,
                "phone": "+962 2 647 5515",
                "website": "https://www.rscn.org.jo",
                "hours": "Daily: 8AM-5PM",
                "rating": 4.6,
                "amenities": json.dumps(["forest trails", "oak trees", "wildlife", "eco-lodge", "nature"])
            },
            {
                "name": "Aqaba South Beach",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Public beach with water sports facilities and diving centers.",
                "address": "South Beach, Aqaba",
                "latitude": 29.4650,
                "longitude": 34.9850,
                "phone": "",
                "website": "",
                "hours": "Daily: 6AM-8PM",
                "rating": 4.5,
                "amenities": json.dumps(["swimming", "diving", "water sports", "beach"])
            },
            {
                "name": "Kempinski Hotel Fitness Center",
                "category": "gym",
                "country": "Jordan",
                "description": "24-hour fitness center at luxury Aqaba resort with classes.",
                "address": "Kempinski Hotel, Red Sea, Aqaba",
                "latitude": 29.5050,
                "longitude": 34.9920,
                "phone": "+962 3 209 0888",
                "website": "https://www.kempinski.com",
                "hours": "24 hours",
                "rating": 4.7,
                "amenities": json.dumps(["24 hour", "luxury", "classes", "pool access"])
            },
            {
                "name": "The Golden Waterfall Pool",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Public swimming pool and bath facilities in Irbid.",
                "address": "Irbid",
                "latitude": 32.5545,
                "longitude": 35.8567,
                "phone": "+962 2 727 0000",
                "website": "",
                "hours": "Daily: 8AM-10PM",
                "rating": 4.4,
                "amenities": json.dumps(["swimming pool", "bath", "affordable", "daily passes"])
            },
            {
                "name": "Yarmouk University Sports Complex",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "University sports facilities open to public with multiple courts.",
                "address": "Yarmouk University, Irbid",
                "latitude": 32.5356,
                "longitude": 35.8423,
                "phone": "+962 2 721 1111",
                "website": "",
                "hours": "Daily: 7AM-9PM",
                "rating": 4.3,
                "amenities": json.dumps(["football", "basketball", "tennis", "athletics track"])
            },
            {
                "name": "Zarqa Sports City",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Major sports complex in Zarqa with stadium and athletic facilities.",
                "address": "Zarqa City",
                "latitude": 32.0667,
                "longitude": 36.1000,
                "phone": "+962 5 398 0000",
                "website": "",
                "hours": "Daily: 6AM-10PM",
                "rating": 4.2,
                "amenities": json.dumps(["stadium", "athletics", "football", "training facilities"])
            },
            {
                "name": "Salt Sports Club",
                "category": "sports_facility",
                "country": "Jordan",
                "description": "Community sports club in historic Salt city with various facilities.",
                "address": "Salt City, Balqa",
                "latitude": 32.0392,
                "longitude": 35.7272,
                "phone": "+962 5 355 0000",
                "website": "",
                "hours": "Daily: 7AM-9PM",
                "rating": 4.1,
                "amenities": json.dumps(["football", "basketball", "community sports", "youth programs"])
            },
            {
                "name": "Jordan Hospital",
                "category": "health_center",
                "country": "Jordan",
                "description": "Leading private hospital with comprehensive medical services and specialized departments.",
                "address": "Queen Noor Street, Amman",
                "latitude": 31.9802,
                "longitude": 35.8324,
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
                "name": "Bayt Sara",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Jordan's first 100% vegan restaurant with Romanian, Italian & Jordanian fusion cuisine.",
                "address": "Omar Bin Al-Khattab St 38, Jabal Amman",
                "latitude": 31.9552,
                "longitude": 35.9450,
                "phone": "+962 7 8900 4242",
                "website": "",
                "hours": "Daily: 12PM-10PM",
                "rating": 4.9,
                "amenities": json.dumps(["100% vegan", "zero sugar options", "homemade", "cat friendly"])
            },
            {
                "name": "Raw & Bowl'd",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Healthy fast-casual restaurant with chopped salads, wraps, fresh juices, and acai bowls.",
                "address": "Nahr Deyala Street, Abdoun, Amman",
                "latitude": 31.9550,
                "longitude": 35.8850,
                "phone": "+962 7 9033 9089",
                "website": "https://www.rawandbowld.com",
                "hours": "Daily: 8AM-10PM",
                "rating": 4.7,
                "amenities": json.dumps(["salad bowls", "smoothies", "acai bowls", "post-workout"])
            },
            {
                "name": "Primal",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Sophisticated healthy dining with gluten-free, dairy-free, and vegan options.",
                "address": "Sweifieh, Amman",
                "latitude": 31.9547,
                "longitude": 35.8642,
                "phone": "+962 6 585 0000",
                "website": "",
                "hours": "Daily: 8AM-11PM",
                "rating": 4.6,
                "amenities": json.dumps(["gluten-free", "dairy-free", "vegan", "allergy-friendly"])
            },
            {
                "name": "Pepper & Pine Co.",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Clean eating restaurant with build-your-own bowls and locally sourced ingredients.",
                "address": "Sido Al-Kurdi Complex, Fawzi al Qawouqji St, Amman",
                "latitude": 31.9480,
                "longitude": 35.8780,
                "phone": "+962 6 590 1234",
                "website": "",
                "hours": "Daily: 10AM-10PM",
                "rating": 4.5,
                "amenities": json.dumps(["build your own bowl", "vegan options", "locally sourced", "clean eating"])
            },
            {
                "name": "Original Bowl - Poke & Sushi",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fresh poke bowls and sushi with high-quality salmon and healthy ingredients.",
                "address": "Ali Nassouh At-Taher St. Bldg. 28, Sweifieh, Amman",
                "latitude": 31.9547,
                "longitude": 35.8642,
                "phone": "+962 6 582 0000",
                "website": "",
                "hours": "Daily: 11AM-11PM",
                "rating": 4.5,
                "amenities": json.dumps(["poke bowls", "sushi", "fresh fish", "healthy"])
            },
            {
                "name": "Seed",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Light healthy meals, homemade nut butters, smoothies, and fresh juices.",
                "address": "Abdoun, Amman",
                "latitude": 31.9425,
                "longitude": 35.8888,
                "phone": "+962 6 593 0000",
                "website": "",
                "hours": "Daily: 8AM-9PM",
                "rating": 4.4,
                "amenities": json.dumps(["smoothies", "nut butters", "light meals", "juices"])
            },
            {
                "name": "Hashem Restaurant",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Famous 100% vegetarian restaurant specializing in falafel, hummus, and traditional dips.",
                "address": "Downtown Amman, Al-Amir Mohammad St",
                "latitude": 31.9552,
                "longitude": 35.9306,
                "phone": "+962 6 463 6440",
                "website": "",
                "hours": "24 hours",
                "rating": 4.8,
                "amenities": json.dumps(["vegetarian", "falafel", "hummus", "budget-friendly"])
            },
            {
                "name": "Captain's Restaurant Aqaba",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fresh seafood restaurant with healthy grilled options and organic dishes.",
                "address": "An-Nahdah Street, Aqaba",
                "latitude": 29.5267,
                "longitude": 35.0078,
                "phone": "+962 7 9923 3111",
                "website": "",
                "hours": "Daily: 11AM-11PM",
                "rating": 4.6,
                "amenities": json.dumps(["fresh seafood", "grilled fish", "organic", "healthy options"])
            },
            {
                "name": "Papaya Restaurant & Cafe Aqaba",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Tropical atmosphere with fresh juices, healthy bowls, and smoothies.",
                "address": "As-Saadeh Street, Aqaba",
                "latitude": 29.5300,
                "longitude": 35.0050,
                "phone": "+962 3 203 0000",
                "website": "",
                "hours": "Daily: 8AM-10PM",
                "rating": 4.5,
                "amenities": json.dumps(["fresh juices", "healthy bowls", "smoothies", "tropical"])
            },
            {
                "name": "Lebnani Al Shamal Irbid",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fresh salad bowls, healthy salads, and nutritious fruit platters in Irbid.",
                "address": "Irbid City Center",
                "latitude": 32.5570,
                "longitude": 35.8479,
                "phone": "+962 2 724 0000",
                "website": "",
                "hours": "Daily: 10AM-11PM",
                "rating": 4.4,
                "amenities": json.dumps(["salad bowls", "fruit platters", "healthy salads", "fresh"])
            },
            {
                "name": "Fit Bowl",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fitness-focused healthy bowl restaurant with protein options and clean meals.",
                "address": "Al-Jafn Street, Mecca St, Amman",
                "latitude": 31.9776,
                "longitude": 35.8433,
                "phone": "+962 6 552 0000",
                "website": "",
                "hours": "Daily: 9AM-10PM",
                "rating": 4.5,
                "amenities": json.dumps(["protein bowls", "fitness meals", "clean eating", "healthy"])
            },
            {
                "name": "Mad Mango",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Clean comfort food with smoothies, salads, and power bowls using free-range ingredients.",
                "address": "Sweifieh, Amman",
                "latitude": 31.9547,
                "longitude": 35.8642,
                "phone": "+962 6 585 1234",
                "website": "",
                "hours": "Daily: 9AM-11PM",
                "rating": 4.5,
                "amenities": json.dumps(["smoothies", "salads", "power bowls", "free-range"])
            },
            {
                "name": "V Spectrum",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Budget-friendly vegan restaurant with enormous Arabic vegan menu.",
                "address": "Near Rainbow Street, Jabal Amman",
                "latitude": 31.9540,
                "longitude": 35.9340,
                "phone": "+962 7 9000 0000",
                "website": "",
                "hours": "Daily: 11AM-10PM",
                "rating": 4.4,
                "amenities": json.dumps(["vegan", "Arabic cuisine", "budget-friendly", "large portions"])
            },
            {
                "name": "Alibaba Restaurant Aqaba",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Local and international cuisine with healthy options and organic seafood dishes.",
                "address": "Al-Hammat Al-Tunisyya, Aqaba",
                "latitude": 29.5250,
                "longitude": 35.0080,
                "phone": "+962 7 9510 4141",
                "website": "",
                "hours": "Daily: 12PM-11PM",
                "rating": 4.5,
                "amenities": json.dumps(["seafood", "organic dishes", "healthy options", "mezze"])
            },
            {
                "name": "Tawaheen Al Hawa",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Family-owned with authentic Jordanian vegetarian and vegan mezze, locally sourced daily.",
                "address": "Jabal Amman, Amman",
                "latitude": 31.9520,
                "longitude": 35.9280,
                "phone": "+962 6 465 5555",
                "website": "",
                "hours": "Daily: 11AM-11PM",
                "rating": 4.6,
                "amenities": json.dumps(["vegetarian mezze", "vegan options", "local", "family-owned"])
            },
            {
                "name": "Zarqa Health Kitchen",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Healthy meal prep and fresh salads in Zarqa with grilled chicken and fish options.",
                "address": "Zarqa City Center",
                "latitude": 32.0728,
                "longitude": 36.0880,
                "phone": "+962 5 398 0000",
                "website": "",
                "hours": "Daily: 9AM-10PM",
                "rating": 4.3,
                "amenities": json.dumps(["meal prep", "fresh salads", "grilled options", "healthy"])
            },
            {
                "name": "Salt Organic Kitchen",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Organic and locally sourced healthy dishes in historic Salt city.",
                "address": "Salt City Center",
                "latitude": 32.0392,
                "longitude": 35.7272,
                "phone": "+962 5 355 0000",
                "website": "",
                "hours": "Daily: 10AM-9PM",
                "rating": 4.4,
                "amenities": json.dumps(["organic", "locally sourced", "traditional", "healthy"])
            },
            {
                "name": "Madaba Fresh Kitchen",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fresh salads, grilled meats, and traditional healthy Jordanian cuisine in Madaba.",
                "address": "King Talal Street, Madaba",
                "latitude": 31.7160,
                "longitude": 35.7939,
                "phone": "+962 5 324 0000",
                "website": "",
                "hours": "Daily: 10AM-10PM",
                "rating": 4.3,
                "amenities": json.dumps(["fresh salads", "grilled meats", "traditional", "healthy"])
            },
            {
                "name": "Jerash Green Table",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Vegetarian and vegan options with fresh juices near the ancient ruins of Jerash.",
                "address": "Jerash City Center",
                "latitude": 32.2747,
                "longitude": 35.8912,
                "phone": "+962 2 634 0000",
                "website": "",
                "hours": "Daily: 9AM-9PM",
                "rating": 4.4,
                "amenities": json.dumps(["vegetarian", "vegan", "fresh juices", "local ingredients"])
            },
            {
                "name": "Ajloun Nature Cafe",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Organic dishes and fresh juices in the heart of Ajloun Forest Reserve area.",
                "address": "Ajloun Castle Road, Ajloun",
                "latitude": 32.3330,
                "longitude": 35.7520,
                "phone": "+962 2 642 0000",
                "website": "",
                "hours": "Daily: 8AM-8PM",
                "rating": 4.5,
                "amenities": json.dumps(["organic", "fresh juices", "nature views", "locally sourced"])
            },
            {
                "name": "Karak Traditional Kitchen",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Traditional Jordanian healthy meals with grilled meats and fresh salads in Karak.",
                "address": "Karak City Center",
                "latitude": 31.1850,
                "longitude": 35.7048,
                "phone": "+962 3 235 0000",
                "website": "",
                "hours": "Daily: 10AM-10PM",
                "rating": 4.3,
                "amenities": json.dumps(["grilled meats", "fresh salads", "traditional", "local"])
            },
            {
                "name": "Mafraq Healthy Bites",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fresh salads, grilled chicken, and healthy bowls in Mafraq city.",
                "address": "Mafraq City Center",
                "latitude": 32.3422,
                "longitude": 36.2083,
                "phone": "+962 2 623 0000",
                "website": "",
                "hours": "Daily: 9AM-10PM",
                "rating": 4.2,
                "amenities": json.dumps(["fresh salads", "grilled chicken", "healthy bowls", "budget-friendly"])
            },
            {
                "name": "Tafilah Mountain Grill",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Grilled proteins and organic vegetables from local farms near Dana Reserve.",
                "address": "Tafilah City",
                "latitude": 30.8375,
                "longitude": 35.6044,
                "phone": "+962 3 224 0000",
                "website": "",
                "hours": "Daily: 11AM-9PM",
                "rating": 4.4,
                "amenities": json.dumps(["grilled proteins", "organic vegetables", "local farms", "healthy"])
            },
            {
                "name": "Petra Healthy Eats",
                "category": "healthy_restaurant",
                "country": "Jordan",
                "description": "Fresh Mediterranean salads and grilled dishes near Petra entrance.",
                "address": "Wadi Musa, Petra",
                "latitude": 30.3285,
                "longitude": 35.4784,
                "phone": "+962 3 215 0000",
                "website": "",
                "hours": "Daily: 7AM-10PM",
                "rating": 4.5,
                "amenities": json.dumps(["Mediterranean", "fresh salads", "grilled dishes", "tourist-friendly"])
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
                "latitude": 29.5200,
                "longitude": 35.0050,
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
