import os
import json
from mistralai import Mistral
from database import get_locations_summary, get_locations_by_category, search_locations

_client = None
_cached_api_key = None

def get_client():
    """Lazily initialize the Mistral client, refreshing if API key changes."""
    global _client, _cached_api_key
    api_key = os.environ.get("MISTRAL_API_KEY")
    if not api_key:
        return None
    if _client is None or api_key != _cached_api_key:
        _client = Mistral(api_key=api_key)
        _cached_api_key = api_key
    return _client

def get_chatbot_context():
    """Build context about available locations for the chatbot."""
    locations = get_locations_summary()
    
    categories = {
        "gym": [],
        "walking_path": [],
        "health_center": [],
        "healthy_restaurant": [],
        "sports_facility": []
    }
    
    for loc in locations:
        if loc["category"] in categories:
            categories[loc["category"]].append(loc)
    
    context = """You are Madinti AI, a helpful assistant for the Madinti platform - a smart digital platform that helps users find health and sports locations in their city.

You have access to the following locations in your database:

"""
    
    category_names = {
        "gym": "Gyms & Fitness Centers",
        "walking_path": "Walking Paths & Trails",
        "health_center": "Health Centers & Clinics",
        "healthy_restaurant": "Healthy Restaurants & Cafes",
        "sports_facility": "Sports Facilities"
    }
    
    for cat_key, cat_name in category_names.items():
        context += f"\n{cat_name}:\n"
        for loc in categories[cat_key]:
            context += f"- {loc['name']} (Rating: {loc['rating']}/5): {loc['description']} Address: {loc['address']}. Hours: {loc['hours']}\n"
    
    context += """

Your responsibilities:
1. Help users find nearby sports and health locations based on their needs
2. Recommend places based on user preferences (type of activity, location, ratings)
3. Provide general guidance about physical activity and healthy habits
4. Answer questions about specific locations in the database
5. Suggest workout routines, healthy eating tips, and wellness advice

Always be friendly, encouraging, and supportive of users' health goals. When recommending locations, mention specific places from the database with their details.
"""
    
    return context

FALLBACK_MODELS = ["mistral-small-latest", "mistral-tiny", "open-mistral-7b"]

def get_user_profile_context(user_profile):
    """Build personalized context from user profile data."""
    if not user_profile:
        return ""
    
    age = user_profile.get('age', '')
    weight = user_profile.get('weight', '')
    sex = user_profile.get('sex', '')
    allergies = user_profile.get('allergies', '')
    
    if not any([age, weight, sex]):
        return ""
    
    context = "\n\nIMPORTANT - USER PROFILE (use this to personalize your responses):\n"
    if age:
        context += f"- Age: {age} years old\n"
    if weight:
        context += f"- Weight: {weight} kg\n"
    if sex:
        context += f"- Sex: {sex}\n"
    if allergies:
        context += f"- Health conditions/Allergies: {allergies}\n"
    
    context += "\nUse this profile information to give personalized health advice, recommend appropriate activities based on age and weight, and avoid suggesting foods or activities that conflict with their health conditions.\n"
    
    return context

def chat_with_gemini(user_message, conversation_history=None, user_profile=None, lang='en'):
    """Send a message to Mistral and get a response with fallback models."""
    client = get_client()
    if client is None:
        if lang == 'ar':
            return "مساعد الذكاء الاصطناعي غير مُعد بعد. يرجى إضافة مفتاح API لتفعيل ميزة الدردشة."
        return "The AI assistant is not configured yet. Please add your Mistral API key to enable the chatbot feature."
    
    if conversation_history is None:
        conversation_history = []
    
    system_context = get_chatbot_context() + get_user_profile_context(user_profile)
    
    if lang == 'ar':
        system_context += "\n\nIMPORTANT LANGUAGE INSTRUCTION: The user has selected Arabic language. You MUST respond entirely in Arabic (العربية). All your responses, recommendations, and advice should be written in Arabic. Use proper Arabic grammar and be culturally appropriate for Arabic-speaking users in Jordan."
    
    messages = [{"role": "system", "content": system_context}]
    
    for msg in conversation_history:
        role = "user" if msg["role"] == "user" else "assistant"
        messages.append({"role": role, "content": msg["content"]})
    
    messages.append({"role": "user", "content": user_message})
    
    last_error = None
    for model in FALLBACK_MODELS:
        try:
            response = client.chat.complete(
                model=model,
                messages=messages,
                temperature=0.7,
                max_tokens=1024
            )
            
            if response.choices and response.choices[0].message.content:
                return response.choices[0].message.content
            return "I'm sorry, I couldn't generate a response. Please try again."
        
        except Exception as e:
            error_message = str(e)
            last_error = error_message
            if "429" in error_message or "rate" in error_message.lower():
                continue
            elif "API key" in error_message.lower() or "authentication" in error_message.lower():
                return "I'm sorry, but the AI service is not configured properly. Please make sure the API key is set up correctly."
            else:
                continue
    
    return "The AI service is temporarily busy. Please try again later or check your API key."

def get_quick_recommendations(category=None):
    """Get quick recommendations without using AI."""
    if category:
        locations = get_locations_by_category(category)
    else:
        from database import get_all_locations
        locations = get_all_locations()
    
    sorted_locations = sorted(locations, key=lambda x: x.get("rating", 0), reverse=True)
    
    return sorted_locations[:5]

def analyze_food_image(image_base64, lang='en'):
    """Analyze a food image for calories and nutritional information with fallback models."""
    client = get_client()
    if client is None:
        return "AI service is not configured. Please add your API key."
    
    import base64
    
    if ',' in image_base64:
        image_base64 = image_base64.split(',')[1]
    
    lang_instruction = "Respond in Arabic." if lang == 'ar' else "Respond in English."
    
    prompt = f"""Analyze this food image and provide detailed nutritional information.
    
Please identify the food items and estimate:
1. Total estimated calories
2. Protein (grams)
3. Carbohydrates (grams)
4. Sugar (grams)
5. Fat (grams)
6. Fiber (grams)

Also calculate the percentage of daily recommended intake based on a 2000 calorie diet.

Format your response EXACTLY as:
FOOD ITEMS: [list the foods you see]

NUTRITIONAL VALUES:
TOTAL CALORIES: [number] kcal ([percentage]% of daily need)
PROTEIN: [number]g ([percentage]% of daily need - based on 50g daily)
CARBS: [number]g ([percentage]% of daily need - based on 275g daily)
SUGAR: [number]g ([percentage]% of daily need - based on 25g daily limit)
FAT: [number]g ([percentage]% of daily need - based on 65g daily)
FIBER: [number]g ([percentage]% of daily need - based on 25g daily)

HEALTH RATING: [Good/Moderate/Poor] for a balanced diet

HEALTH TIP: [Brief advice about this food and how it fits into a healthy diet]

{lang_instruction}"""
    
    vision_models = ["pixtral-12b-2409", "mistral-small-latest"]
    
    for model in vision_models:
        try:
            response = client.chat.complete(
                model=model,
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "image_url",
                                "image_url": f"data:image/jpeg;base64,{image_base64}"
                            },
                            {
                                "type": "text",
                                "text": prompt
                            }
                        ]
                    }
                ],
                temperature=0.3,
                max_tokens=1024
            )
            
            if response.choices and response.choices[0].message.content:
                return response.choices[0].message.content
            return "Could not analyze the food image."
        
        except Exception as e:
            error_message = str(e)
            if "429" in error_message or "rate" in error_message.lower():
                continue
            elif "API key" in error_message.lower():
                return "AI service is not configured properly."
            else:
                continue
    
    return "The AI service is temporarily busy. Your daily quota may have been reached. Please try again later."
