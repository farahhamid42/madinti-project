import os
import json
from google import genai
from google.genai import types
from database import get_locations_summary, get_locations_by_category, search_locations
from madinti_config import config

_client = None

def get_client():
    """Lazily initialize the Gemini client."""
    global _client
    api_key = config.GOOGLE_API_KEY
    if not api_key:
        return None
    if _client is None:
        _client = genai.Client(api_key=api_key)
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

def chat_with_gemini(user_message, conversation_history=None):
    """Send a message to Gemini and get a response."""
    try:
        client = get_client()
        if client is None:
            return "The AI assistant is not configured yet. Please add your Gemini API key to enable the chatbot feature."
        
        if conversation_history is None:
            conversation_history = []
        
        system_context = get_chatbot_context()
        
        contents = []
        
        for msg in conversation_history:
            role = "user" if msg["role"] == "user" else "model"
            contents.append(types.Content(role=role, parts=[types.Part(text=msg["content"])]))
        
        contents.append(types.Content(role="user", parts=[types.Part(text=user_message)]))
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=system_context,
                temperature=0.7,
                max_output_tokens=1024
            )
        )
        
        return response.text if response.text else "I'm sorry, I couldn't generate a response. Please try again."
    
    except Exception as e:
        error_message = str(e)
        if "API key" in error_message.lower():
            return "I'm sorry, but the AI service is not configured properly. Please make sure the API key is set up correctly."
        return f"I encountered an error: {error_message}. Please try again."

def get_quick_recommendations(category=None):
    """Get quick recommendations without using AI."""
    if category:
        locations = get_locations_by_category(category)
    else:
        from database import get_all_locations
        locations = get_all_locations()
    
    sorted_locations = sorted(locations, key=lambda x: x.get("rating", 0), reverse=True)
    
    return sorted_locations[:5]
