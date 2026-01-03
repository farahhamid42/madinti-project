let map;
let sportsMap;
let healthMap;
let markers = [];
let locations = [];
let conversationHistory = [];
let sportLocationsList = [];
let healthLocationsList = [];

// Global API helper with error handling
async function apiCall(url, options = {}) {
    try {
        const response = await fetch(url, options);
        
        if (response.status === 429) {
            showToast(currentLang === 'ar' ? 'الرجاء الانتظار قليلاً' : 'Please wait a moment...', 'warning');
            return null;
        }
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
}

// Toast notification for user feedback
function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `<i class="fas fa-${type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

const categoryIcons = {
    gym: 'fa-dumbbell',
    walking_path: 'fa-route',
    health_center: 'fa-hospital',
    healthy_restaurant: 'fa-utensils',
    sports_facility: 'fa-futbol'
};

const categoryNames = {
    gym: 'Gym & Fitness',
    walking_path: 'Walking Path',
    health_center: 'Health Center',
    healthy_restaurant: 'Healthy Restaurant',
    sports_facility: 'Sports Facility'
};

const categoryColors = {
    gym: '#e74c3c',
    walking_path: '#27ae60',
    health_center: '#3498db',
    healthy_restaurant: '#f39c12',
    sports_facility: '#9b59b6'
};

const translations = {
    en: {
        title: "Madinti",
        welcome: "Welcome to Madinti",
        onboardingTitle: "Welcome to Madinti",
        onboardingSub: "Help us personalize your experience",
        age: "Age",
        weight: "Weight (kg)",
        sex: "Sex",
        male: "Male",
        female: "Female",
        allergies: "Allergies / Health Conditions",
        startBtn: "Start Exploring",
        sports: "Sports",
        healthFood: "Health & Food",
        aiAdvice: "Personalized AI Advice",
        backHome: "Back to Home",
        sportsTitle: "Sports Locations in Jordan",
        healthTitle: "Healthy Restaurants in Jordan",
        searchPlaceholder: "Search locations...",
        googleSearchPlaceholder: "Search on Google Maps...",
        categories: "Categories",
        nearby: "Nearby Places",
        allLocations: "All Locations",
        aiAssistant: "AI Assistant",
        askAi: "Ask me anything about health and sports locations in Jordan!",
        streakTitle: "Daily Streak",
        streakText: "Visit Madinti daily to keep your flame alive! Each day you check in, your streak increases. Don't miss a day!",
        langText: "AR",
        mainTitle: "Welcome to Madinti",
        mainSubtitle: "Your smart health & fitness companion in Jordan",
        aboutText: "Madinti helps you discover the best health and fitness locations across Jordan. Find gyms, walking paths, sports facilities, and healthy restaurants near you. Track your daily steps, scan food to check calories, and get personalized health recommendations.",
        feature1: "Explore health & sports locations on interactive maps",
        feature2: "Track your daily steps and activity",
        feature3: "Track your daily meal calories",
        feature4: "Get directions to any location via Google Maps",
        homeInstruction: "Choose a feature from below to get started",
                navHome: "Home",
        navMaps: "Locations",
        navSteps: "Steps",
        navScan: "Scan",
        adviceTitle: "Today's Health Tips",
        advice1Title: "Stay Active",
        advice1Text: "Try to walk at least 10,000 steps daily. Use the step counter to track your progress!",
        advice2Title: "Eat Healthy",
        advice2Text: "Choose nutritious meals. Scan your food with our AI to check calories and make better choices.",
        advice3Title: "Exercise Regularly",
        advice3Text: "Find a gym or sports facility near you using our map. Aim for 30 minutes of activity daily.",
        dailyTip: "Tip: Drinking 8 glasses of water daily helps maintain energy and supports your fitness goals!"
    },
    ar: {
        title: "مدينتي",
        welcome: "مرحباً بك في مدينتي",
        onboardingTitle: "مرحباً بك في مدينتي",
        onboardingSub: "ساعدنا في تخصيص تجربتك",
        age: "العمر",
        weight: "الوزن (كجم)",
        sex: "الجنس",
        male: "ذكر",
        female: "أنثى",
        allergies: "الحساسية / الظروف الصحية",
        startBtn: "ابدأ الاستكشاف",
        sports: "رياضة",
        healthFood: "الصحة والغذاء",
        aiAdvice: "نصيحة الذكاء الاصطناعي المخصصة",
        backHome: "العودة للرئيسية",
        sportsTitle: "المواقع الرياضية في الأردن",
        healthTitle: "المواقع الصحية في الأردن",
        searchPlaceholder: "البحث عن المواقع...",
        googleSearchPlaceholder: "البحث في خرائط جوجل...",
        categories: "الفئات",
        nearby: "الأماكن القريبة",
        allLocations: "جميع المواقع",
        aiAssistant: "مساعد الذكاء الاصطناعي",
        askAi: "اسألني أي شيء عن المواقع الصحية والرياضية في الأردن!",
        streakTitle: "النشاط اليومي",
        streakText: "قم بزيارة مدينتي يومياً للحفاظ على شعلتك! كل يوم تسجل فيه الدخول، يزداد نشاطك. لا تفوت يوماً!",
        langText: "EN",
        mainTitle: "مرحباً بك في مدينتي",
        mainSubtitle: "رفيقك الذكي للصحة واللياقة في الأردن",
        aboutText: "مدينتي يساعدك على اكتشاف أفضل مواقع الصحة واللياقة في الأردن. اعثر على الجيم ومسارات المشي والمرافق الرياضية والمطاعم الصحية بالقرب منك. تتبع خطواتك اليومية، امسح الطعام لمعرفة السعرات، واحصل على توصيات صحية مخصصة.",
        feature1: "استكشف مواقع الصحة والرياضة على خرائط تفاعلية",
        feature2: "تتبع خطواتك ونشاطك اليومي",
        feature3: "تتبع سعرات وجباتك اليومية",
        feature4: "احصل على الاتجاهات لأي موقع عبر خرائط جوجل",
        homeInstruction: "اختر ميزة من الأسفل للبدء",
                navHome: "الرئيسية",
        navMaps: "المواقع",
        navSteps: "الخطوات",
        navScan: "مسح",
        categoryNames: {
            gym: 'جمنازيوم ولياقة',
            walking_path: 'مسارات المشي',
            health_center: 'مراكز صحية',
            healthy_restaurant: 'مطاعم صحية',
            sports_facility: 'مرافق رياضية'
        },
        adviceTitle: "نصائح صحية لهذا اليوم",
        advice1Title: "ابق نشيطاً",
        advice1Text: "حاول المشي 10,000 خطوة يومياً على الأقل. استخدم عداد الخطوات لتتبع تقدمك!",
        advice2Title: "تناول طعاماً صحياً",
        advice2Text: "اختر وجبات مغذية. امسح طعامك بالذكاء الاصطناعي لمعرفة السعرات واتخاذ خيارات أفضل.",
        advice3Title: "مارس الرياضة بانتظام",
        advice3Text: "اعثر على جيم أو مرفق رياضي بالقرب منك باستخدام خريطتنا. استهدف 30 دقيقة من النشاط يومياً.",
        dailyTip: "نصيحة: شرب 8 أكواب من الماء يومياً يساعد في الحفاظ على الطاقة ويدعم أهداف لياقتك!"
    }
};

let currentLang = localStorage.getItem('madinti_lang') || 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('madinti_lang', currentLang);
    applyTranslations();
    applyFoodCameraTranslations();
    applyStepsTranslations();
    loadPersonalizedHealthAdvice();
}

function applyTranslations() {
    const t = translations[currentLang];
    const isRtl = currentLang === 'ar';
    document.body.classList.toggle('rtl', isRtl);
    
    // Update text content
    document.title = `${t.title} - Smart Health & Sports Finder`;
    const logoTitle = document.querySelector('.logo h1');
    if (logoTitle) logoTitle.textContent = t.title;
    
    const homeTitle = document.querySelector('.home-title');
    if (homeTitle) homeTitle.textContent = t.welcome;
    
    const onboardingH2 = document.querySelector('.onboarding-card h2');
    if (onboardingH2) onboardingH2.textContent = t.onboardingTitle;
    
    const onboardingP = document.querySelector('.onboarding-card p');
    if (onboardingP) onboardingP.textContent = t.onboardingSub;
    
    const sportsH3 = document.querySelector('[data-navigate="sports-map"] h3');
    if (sportsH3) sportsH3.textContent = t.sports;
    
    const healthH3 = document.querySelector('[data-navigate="health-map"] h3');
    if (healthH3) healthH3.textContent = t.healthFood;
    
    const adviceH3 = document.querySelector('#ai-advice-section h3');
    if (adviceH3) adviceH3.textContent = t.aiAdvice;
    
    const backBtns = document.querySelectorAll('.back-btn');
    backBtns.forEach(btn => {
        const icon = btn.querySelector('i').outerHTML;
        btn.innerHTML = `${icon} ${t.backHome}`;
    });
    
    const sportsMapH2 = document.querySelector('#sports-map-section h2');
    if (sportsMapH2) sportsMapH2.textContent = t.sportsTitle;
    
    const healthMapH2 = document.querySelector('#health-map-section h2');
    if (healthMapH2) healthMapH2.textContent = t.healthTitle;
    
    const searchIn = document.getElementById('search-input');
    if (searchIn) searchIn.placeholder = t.searchPlaceholder;
    
    const gSearchIn = document.getElementById('google-search-input');
    if (gSearchIn) gSearchIn.placeholder = t.googleSearchPlaceholder;
    
    const categoriesH3 = document.querySelector('.categories h3');
    if (categoriesH3) categoriesH3.textContent = t.categories;
    
    const nearbyH3 = document.querySelector('.location-list h3');
    if (nearbyH3) nearbyH3.textContent = t.nearby;
    
    const allLocsH2 = document.querySelector('#locations-section h2');
    if (allLocsH2) allLocsH2.textContent = t.allLocations;
    
    const aiH3 = document.querySelector('.ai-panel-header h3');
    if (aiH3) aiH3.textContent = t.aiAssistant;
    
    const askAiP = document.querySelector('.ai-panel-content p');
    if (askAiP) askAiP.textContent = t.askAi;
    
    const streakStrong = document.querySelector('.streak-tooltip strong');
    if (streakStrong) streakStrong.textContent = t.streakTitle;
    
    const streakTip = document.querySelector('.streak-tooltip');
    if (streakTip) {
        const strong = streakTip.querySelector('strong').outerHTML;
        streakTip.innerHTML = `${strong}<br>${t.streakText}`;
    }
    
    const langSpan = document.getElementById('lang-text');
    if (langSpan) langSpan.textContent = t.langText;
    
    // Main intro page translations
    const mainTitle = document.getElementById('main-title');
    if (mainTitle) mainTitle.textContent = t.mainTitle;
    
    const mainSubtitle = document.getElementById('main-subtitle');
    if (mainSubtitle) mainSubtitle.textContent = t.mainSubtitle;
    
    const aboutText = document.getElementById('about-text');
    if (aboutText) aboutText.textContent = t.aboutText;
    
    const feature1 = document.getElementById('feature-1');
    if (feature1) feature1.textContent = t.feature1;
    const feature2 = document.getElementById('feature-2');
    if (feature2) feature2.textContent = t.feature2;
    const feature3 = document.getElementById('feature-3');
    if (feature3) feature3.textContent = t.feature3;
    const feature4 = document.getElementById('feature-4');
    if (feature4) feature4.textContent = t.feature4;
    
    const homeInstruction = document.getElementById('home-instruction');
    if (homeInstruction) homeInstruction.textContent = t.homeInstruction;
    
        
    // Bottom nav translations
    const navBtns = document.querySelectorAll('.bottom-nav .nav-btn span');
    if (navBtns.length >= 4) {
        navBtns[0].textContent = t.navHome;
        navBtns[1].textContent = t.navMaps;
        navBtns[2].textContent = t.navSteps;
        navBtns[3].textContent = t.navScan;
    }
    
    // Personalized advice translations
    const adviceTitle = document.getElementById('advice-title');
    if (adviceTitle) adviceTitle.textContent = t.adviceTitle;
    
    const advice1Title = document.getElementById('advice-1-title');
    if (advice1Title) advice1Title.textContent = t.advice1Title;
    const advice1Text = document.getElementById('advice-1-text');
    if (advice1Text) advice1Text.textContent = t.advice1Text;
    
    const advice2Title = document.getElementById('advice-2-title');
    if (advice2Title) advice2Title.textContent = t.advice2Title;
    const advice2Text = document.getElementById('advice-2-text');
    if (advice2Text) advice2Text.textContent = t.advice2Text;
    
    const advice3Title = document.getElementById('advice-3-title');
    if (advice3Title) advice3Title.textContent = t.advice3Title;
    const advice3Text = document.getElementById('advice-3-text');
    if (advice3Text) advice3Text.textContent = t.advice3Text;
    
    const dailyTip = document.getElementById('daily-tip-text');
    if (dailyTip) dailyTip.textContent = t.dailyTip;
}

document.addEventListener('DOMContentLoaded', function() {
    checkIntroScreen();
    setupIntroScreen();
    checkOnboarding();
    setupEventListeners();
    initializeStreak();
    loadHomePageBlocks();
    loadPersonalizedHealthAdvice();
    applyTranslations();
    updatePersonalizedGreeting();
    setupFoodCamera();
    applyFoodCameraTranslations();
    setupAIPage();
    applyAIPageTranslations();
    initializeSteps();
    autoStartStepTracking();
});

function checkOnboarding() {
}

function updateFlameSize(streak) {
    const flameElement = document.getElementById('flame-top');
    if (!flameElement) return;
    
    // Scale from 0.8 (day 1) to 2.0 (day 10)
    // Formula: base_scale + (current_day - 1) * increment
    // For 10 steps from 0.8 to 2.0, increment is (2.0 - 0.8) / 9 = 0.133
    const baseScale = 0.8;
    const maxDay = 10;
    const currentStreak = Math.min(streak, maxDay);
    const scale = baseScale + (currentStreak - 1) * 0.133;
    
    flameElement.style.transform = `scale(${scale})`;
    flameElement.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    
    // Also adjust glow intensity based on streak
    const glowOpacity = 0.2 + (currentStreak / 10) * 0.5;
    flameElement.style.filter = `drop-shadow(0 0 ${currentStreak * 2}px rgba(255, 87, 34, ${glowOpacity}))`;
}

async function loadHomePageBlocks() {
    const t = translations[currentLang];
    const sportsBlock = document.getElementById('sports-block');
    const healthBlock = document.getElementById('health-block');
    
    // Add translation keys for gender
    const sexSelect = document.getElementById('sex');
    if (sexSelect) {
        sexSelect.options[0].text = t.male;
        sexSelect.options[1].text = t.female;
    }

    try {
        const response = await fetch('/api/locations?country=Jordan');
        const data = await response.json();
        
        if (data.success) {
            const locs = data.locations;
            
            // Filter and sort for sports
            const sportsLocs = locs.filter(l => l.category === 'gym' || l.category === 'sports_facility');
            if (sportsBlock) {
                sportsBlock.innerHTML = sportsLocs.slice(0, 3).map(loc => `
                    <div class="location-item" onclick="showLocationDetails(${JSON.stringify(loc).replace(/"/g, '&quot;')})">
                        <h4>${loc.name}</h4>
                        <div class="address">${loc.address}</div>
                        <div class="rating">${getStarRating(loc.rating)} ${loc.rating}/5</div>
                    </div>
                `).join('');
            }
            
            // Filter and sort for health
            const healthLocs = locs.filter(l => l.category === 'health_center' || l.category === 'healthy_restaurant' || l.category === 'walking_path');
            if (healthBlock) {
                healthBlock.innerHTML = healthLocs.slice(0, 3).map(loc => `
                    <div class="location-item" onclick="showLocationDetails(${JSON.stringify(loc).replace(/"/g, '&quot;')})">
                        <h4>${loc.name}</h4>
                        <div class="address">${loc.address}</div>
                        <div class="rating">${getStarRating(loc.rating)} ${loc.rating}/5</div>
                    </div>
                `).join('');
            }
            
            // Generate AI Advice
            generateAIAdvice();
        }
    } catch (error) {
        console.error('Error loading home blocks:', error);
    }
}

async function generateAIAdvice() {
    const container = document.getElementById('ai-advice-container');
    if (!container) return;
    
    const userProfile = JSON.parse(localStorage.getItem('madinti_user_profile') || '{}');
    const prompt = `Based on a ${userProfile.age} year old ${userProfile.sex} weighing ${userProfile.weight}kg with health conditions: ${userProfile.allergies || 'none'}. 
    Provide 3 short, practical health/sports tips for someone living in Jordan. 
    Return ONLY the 3 tips as a plain text list separated by newlines. No numbering.
    IMPORTANT: Respond in ${currentLang === 'ar' ? 'Arabic' : 'English'}.`;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: prompt, userProfile: getUserProfile(), lang: currentLang })
        });
        const data = await response.json();
        
        if (data.success) {
            const tips = data.response.split('\n').filter(t => t.trim().length > 0).slice(0, 3);
            container.innerHTML = tips.map(tip => `
                <div class="advice-tip">
                    <i class="fas fa-check-circle"></i>
                    <span>${tip}</span>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error generating advice:', error);
        container.innerHTML = '<p>Could not load personalized advice at this time.</p>';
    }
}

function initializeStreak() {
    const today = new Date().toDateString();
    const streakData = JSON.parse(localStorage.getItem('madinti_streak') || '{"count": 0, "lastDate": null}');
    const flameElement = document.getElementById('flame-top');
    const streakCountElement = document.getElementById('streak-count-top');
    
    if (streakData.lastDate === today) {
        if (flameElement) flameElement.classList.add('active');
    } else if (streakData.lastDate) {
        const lastDate = new Date(streakData.lastDate);
        const daysDiff = Math.floor((new Date(today) - lastDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff === 1) {
            streakData.count += 1;
            streakData.lastDate = today;
            if (flameElement) flameElement.classList.add('active');
        } else {
            streakData.count = 1;
            streakData.lastDate = today;
            if (flameElement) flameElement.classList.add('active');
        }
    } else {
        streakData.count = 1;
        streakData.lastDate = today;
        if (flameElement) flameElement.classList.add('active');
    }
    
    if (streakCountElement) streakCountElement.textContent = streakData.count;
    updateFlameSize(streakData.count);
    localStorage.setItem('madinti_streak', JSON.stringify(streakData));
}

function initMap() {
    map = L.map('map').setView([31.9454, 35.9284], 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
}

async function loadCategories() {
    try {
        const response = await fetch('/api/categories');
        const data = await response.json();
        
        if (data.success) {
            renderCategories(data.categories);
        }
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

function renderCategories(categories) {
    const container = document.getElementById('category-list');
    if (!container) return;
    container.innerHTML = '';
    
    const t = translations[currentLang];
    const allBtn = document.createElement('button');
    allBtn.className = 'category-btn active';
    allBtn.innerHTML = `<i class="fas fa-list"></i> ${currentLang === 'ar' ? 'الكل' : 'All'}`;
    allBtn.dataset.category = '';
    container.appendChild(allBtn);
    
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        const catName = currentLang === 'ar' ? (translations.ar.categoryNames[cat.id] || cat.name) : cat.name;
        btn.innerHTML = `<i class="fas ${categoryIcons[cat.id]}"></i> ${catName}`;
        btn.dataset.category = cat.id;
        container.appendChild(btn);
    });
}

async function loadLocations(category = '') {
    try {
        let url = '/api/locations?country=Jordan';
        if (category) {
            url += `&category=${category}`;
        }
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.success) {
            locations = data.locations;
            renderLocationsList(locations);
            updateMapMarkers(locations);
            renderLocationsGrid(locations);
        }
    } catch (error) {
        console.error('Error loading locations:', error);
    }
}

function renderLocationsList(locs) {
    const container = document.querySelector('#location-list .locations-container');
    if (!container) return;
    container.innerHTML = '';
    
    locs.forEach(loc => {
        const card = document.createElement('div');
        card.className = 'location-card';
        card.innerHTML = `
            <h4>${loc.name}</h4>
            <span class="category-badge">${categoryNames[loc.category] || loc.category}</span>
            <div class="rating">
                ${getStarRating(loc.rating)} ${loc.rating}/5
            </div>
            <p class="address"><i class="fas fa-map-marker-alt"></i> ${loc.address}</p>
        `;
        card.addEventListener('click', () => showLocationDetails(loc));
        container.appendChild(card);
    });
}

function renderLocationsGrid(locs) {
    const container = document.getElementById('locations-grid');
    if (!container) return;
    container.innerHTML = '';
    
    locs.forEach(loc => {
        const card = document.createElement('div');
        card.className = 'location-card-large';
        card.innerHTML = `
            <div class="card-header">
                <h3>${loc.name}</h3>
                <span class="category"><i class="fas ${categoryIcons[loc.category]}"></i> ${categoryNames[loc.category] || loc.category}</span>
            </div>
            <div class="card-body">
                <p>${loc.description}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${loc.address}</p>
            </div>
            <div class="card-footer">
                <span class="rating">${getStarRating(loc.rating)} ${loc.rating}/5</span>
                <span class="hours"><i class="fas fa-clock"></i> ${loc.hours}</span>
            </div>
        `;
        card.addEventListener('click', () => showLocationDetails(loc));
        container.appendChild(card);
    });
}

function updateMapMarkers(locs) {
    if (!map) return;
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    // Sport-specific icons and colors for detailed markers
    const sportIcons = {
        football: 'fa-futbol',
        basketball: 'fa-basketball-ball',
        swimming: 'fa-swimmer',
        tennis: 'fa-table-tennis',
        gym: 'fa-dumbbell',
        running: 'fa-running',
        martial: 'fa-hand-fist'
    };
    const sportColors = {
        football: '#27ae60',
        basketball: '#e67e22',
        swimming: '#3498db',
        tennis: '#9b59b6',
        gym: '#e74c3c',
        running: '#1abc9c',
        martial: '#34495e'
    };
    
    // Detect sport type for sports categories
    function getIconForLocation(loc) {
        if (loc.category === 'gym' || loc.category === 'sports_facility' || loc.category === 'walking_path') {
            const searchText = (loc.name + ' ' + (loc.description || '')).toLowerCase();
            for (const [sport, keywords] of Object.entries(sportKeywords)) {
                if (keywords.some(kw => searchText.includes(kw.toLowerCase()))) {
                    return { icon: sportIcons[sport], color: sportColors[sport] };
                }
            }
            if (loc.category === 'gym') return { icon: 'fa-dumbbell', color: '#e74c3c' };
            if (loc.category === 'walking_path') return { icon: 'fa-running', color: '#1abc9c' };
            return { icon: 'fa-futbol', color: '#27ae60' };
        }
        return { icon: categoryIcons[loc.category], color: categoryColors[loc.category] || '#2ecc71' };
    }
    
    locs.forEach(loc => {
        const { icon: iconClass, color } = getIconForLocation(loc);
        const shortName = loc.name.length > 25 ? loc.name.substring(0, 23) + '...' : loc.name;
        
        const icon = L.divIcon({
            className: 'gmap-marker',
            html: `
                <div class="gmap-pin-container" title="${loc.name}">
                    <div class="gmap-pin" style="background-color: ${color};">
                        <i class="fas ${iconClass}"></i>
                    </div>
                    <div class="gmap-pin-tail" style="border-top-color: ${color};"></div>
                    <div class="gmap-label">${shortName}</div>
                </div>
            `,
            iconSize: [150, 60],
            iconAnchor: [75, 45]
        });
        
        const marker = L.marker([loc.latitude, loc.longitude], { icon })
            .addTo(map)
            .bindPopup(`
                <div class="gmap-popup">
                    <h4>${loc.name}</h4>
                    <div class="popup-category"><i class="fas ${iconClass}"></i> ${categoryNames[loc.category]}</div>
                    <div class="popup-rating">${getStarRating(loc.rating)} ${loc.rating}/5</div>
                    <div class="popup-address"><i class="fas fa-map-marker-alt"></i> ${loc.address}</div>
                </div>
            `, { maxWidth: 280 });
        
        marker.on('click', () => showLocationDetails(loc));
        markers.push(marker);
    });
    
    if (locs.length > 0) {
        const bounds = L.latLngBounds(locs.map(loc => [loc.latitude, loc.longitude]));
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}

function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function showLocationDetails(loc) {
    const modal = document.getElementById('location-modal');
    const modalBody = document.getElementById('modal-body');
    if (!modal || !modalBody) return;
    
    let amenities = [];
    try {
        amenities = JSON.parse(loc.amenities || '[]');
    } catch (e) {
        amenities = [];
    }
    
    let dietaryTags = [];
    try {
        dietaryTags = JSON.parse(loc.dietary_tags || '[]');
    } catch (e) {
        dietaryTags = [];
    }
    
    const isVegan = dietaryTags.includes('vegan');
    const isVegetarian = dietaryTags.includes('vegetarian');
    const hasVeganOptions = dietaryTags.includes('vegan_options');
    const hasVegetarianOptions = dietaryTags.includes('vegetarian_options');
    
    const isAr = currentLang === 'ar';
    // Use place name + address for Google Maps search so it shows the actual business
    const searchQuery = encodeURIComponent(`${loc.name}, ${loc.address}`);
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`;
    const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`;
    
    let dietaryBadges = '';
    if (isVegan) dietaryBadges += `<span class="dietary-badge vegan"><i class="fas fa-leaf"></i> ${isAr ? 'نباتي 100%' : '100% Vegan'}</span>`;
    if (isVegetarian) dietaryBadges += `<span class="dietary-badge vegetarian"><i class="fas fa-seedling"></i> ${isAr ? 'نباتي' : 'Vegetarian'}</span>`;
    if (hasVeganOptions && !isVegan) dietaryBadges += `<span class="dietary-badge vegan-options"><i class="fas fa-leaf"></i> ${isAr ? 'خيارات نباتية' : 'Vegan Options'}</span>`;
    if (hasVegetarianOptions && !isVegetarian) dietaryBadges += `<span class="dietary-badge vegetarian-options"><i class="fas fa-seedling"></i> ${isAr ? 'خيارات نباتية' : 'Vegetarian Options'}</span>`;
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2>${loc.name}</h2>
            <span class="category"><i class="fas ${categoryIcons[loc.category]}"></i> ${categoryNames[loc.category] || loc.category}</span>
            ${dietaryBadges ? `<div class="dietary-badges">${dietaryBadges}</div>` : ''}
        </div>
        <div class="modal-details">
            <div class="detail-item">
                <i class="fas fa-star"></i>
                <div>
                    <div class="label">${isAr ? 'التقييم' : 'Rating'}</div>
                    <div class="value">${getStarRating(loc.rating)} ${loc.rating}/5</div>
                </div>
            </div>
            <div class="detail-item">
                <i class="fas fa-info-circle"></i>
                <div>
                    <div class="label">${isAr ? 'الوصف' : 'Description'}</div>
                    <div class="value">${loc.description}</div>
                </div>
            </div>
            <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                    <div class="label">${isAr ? 'العنوان' : 'Address'}</div>
                    <div class="value">${loc.address}</div>
                </div>
            </div>
            <div class="detail-item">
                <i class="fas fa-clock"></i>
                <div>
                    <div class="label">${isAr ? 'ساعات العمل' : 'Hours'}</div>
                    <div class="value">${loc.hours}</div>
                </div>
            </div>
            ${loc.phone ? `
            <div class="detail-item">
                <i class="fas fa-phone"></i>
                <div>
                    <div class="label">${isAr ? 'الهاتف' : 'Phone'}</div>
                    <div class="value"><a href="tel:${loc.phone}">${loc.phone}</a></div>
                </div>
            </div>
            ` : ''}
            ${loc.website ? `
            <div class="detail-item">
                <i class="fas fa-globe"></i>
                <div>
                    <div class="label">${isAr ? 'الموقع' : 'Website'}</div>
                    <div class="value"><a href="${loc.website}" target="_blank">${isAr ? 'زيارة الموقع' : 'Visit Website'}</a></div>
                </div>
            </div>
            ` : ''}
            ${amenities.length > 0 ? `
            <div class="detail-item">
                <i class="fas fa-check-circle"></i>
                <div>
                    <div class="label">${isAr ? 'المرافق' : 'Amenities'}</div>
                    <div class="amenities-list">
                        ${amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('')}
                    </div>
                </div>
            </div>
            ` : ''}
        </div>
        <div class="modal-actions">
            <a href="${googleMapsUrl}" target="_blank" class="google-maps-btn">
                <i class="fas fa-directions"></i>
                ${isAr ? 'الاتجاهات' : 'Get Directions'}
            </a>
            <a href="${googleMapsSearchUrl}" target="_blank" class="google-maps-btn secondary">
                <i class="fas fa-map"></i>
                ${isAr ? 'عرض في خرائط جوجل' : 'View in Google Maps'}
            </a>
        </div>
    `;
    
    modal.classList.add('active');
}

function toggleAIPanel() {
    const aiPanel = document.getElementById('ai-panel');
    if (aiPanel) aiPanel.classList.toggle('open');
}

function navigateToAI() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('ai-assistant-section').classList.add('active');
    
    // Hide bottom nav on AI page
    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) bottomNav.style.display = 'none';
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
    
    applyAIPageTranslations();
}

function navigateToMain() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('main-section').classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const mainBtn = document.querySelector('[data-page="main"]');
    if (mainBtn) mainBtn.classList.add('active');
    
    // Show bottom nav on main page
    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) bottomNav.style.display = 'flex';
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
}

function navigateToHome() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('home-section').classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const homeNavLink = document.querySelector('[data-section="home"]');
    if (homeNavLink) homeNavLink.classList.add('active');
    
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const homeBtn = document.querySelector('[data-page="home"]');
    if (homeBtn) homeBtn.classList.add('active');
    
    // Show bottom nav on maps page
    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) bottomNav.style.display = 'flex';
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
}

// Separate map instances for each sport
const sportMaps = {};

function navigateToSportMap(sportType) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const sectionId = sportType === 'all' ? 'all-sports-map-section' : `${sportType}-map-section`;
    document.getElementById(sectionId).classList.add('active');
    setTimeout(() => initSportMap(sportType), 100);
}

let currentSportFilter = null;

function filterBySport(sport) {
    document.querySelectorAll('.sport-category-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.sport === sport) {
            item.classList.add('active');
        }
    });
    
    currentSportFilter = sport === 'all' ? null : sport;
    navigateToSportMap(sport);
}

function navigateToHealthMap() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('health-map-section').classList.add('active');
    setTimeout(() => initHealthMap(), 100);
}

function initSportMap(sportType) {
    const mapId = sportType === 'all' ? 'all-sports-map' : `${sportType}-map`;
    
    if (!sportMaps[sportType]) {
        sportMaps[sportType] = L.map(mapId).setView([31.9454, 35.9284], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(sportMaps[sportType]);
    } else {
        sportMaps[sportType].invalidateSize();
    }
    loadSportMapLocations(sportType);
}

function initHealthMap() {
    if (!healthMap) {
        healthMap = L.map('health-map').setView([31.9454, 35.9284], 9);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(healthMap);
    } else {
        healthMap.invalidateSize();
    }
    loadHealthMapLocations();
}

const sportKeywords = {
    football: ['football', 'soccer', 'ملعب كرة', 'كرة القدم', 'faisaly', 'orthodox', 'stadium'],
    basketball: ['basketball', 'كرة السلة'],
    swimming: ['swim', 'pool', 'مسبح', 'سباحة', 'aqua'],
    tennis: ['tennis', 'تنس', 'racket', 'padel'],
    gym: ['gym', 'fitness', 'صالة', 'رياضية', 'weights', 'training', 'crossfit', 'hive', 'gold'],
    running: ['running', 'track', 'jogging', 'مسار', 'walking', 'جري', 'park', 'forest', 'path'],
    martial: ['martial', 'karate', 'judo', 'boxing', 'ملاكمة', 'taekwondo', 'mma']
};

const sportIcons = {
    football: 'fa-futbol',
    basketball: 'fa-basketball-ball',
    swimming: 'fa-swimmer',
    tennis: 'fa-table-tennis',
    gym: 'fa-dumbbell',
    running: 'fa-running',
    martial: 'fa-hand-fist',
    all: 'fa-th-large'
};

const sportColors = {
    football: '#27ae60',
    basketball: '#e67e22',
    swimming: '#3498db',
    tennis: '#9b59b6',
    gym: '#e74c3c',
    running: '#1abc9c',
    martial: '#34495e',
    all: '#2ecc71'
};

function detectSportType(loc) {
    const searchText = (loc.name + ' ' + (loc.description || '')).toLowerCase();
    for (const [sport, keywords] of Object.entries(sportKeywords)) {
        if (keywords.some(kw => searchText.includes(kw.toLowerCase()))) {
            return sport;
        }
    }
    if (loc.category === 'gym') return 'gym';
    if (loc.category === 'walking_path') return 'running';
    return 'football';
}

function loadSportMapLocations(sportType) {
    const currentMap = sportMaps[sportType];
    const infoId = sportType === 'all' ? 'all-sports-info' : `${sportType}-info`;
    
    Promise.all([
        fetch('/api/locations?category=sports_facility&country=Jordan').then(r => r.json()),
        fetch('/api/locations?category=gym&country=Jordan').then(r => r.json()),
        fetch('/api/locations?category=walking_path&country=Jordan').then(r => r.json())
    ]).then(([sportsData, gymData, walkingData]) => {
        let allLocations = [
            ...(sportsData.locations || []),
            ...(gymData.locations || []),
            ...(walkingData.locations || [])
        ];
        
        // Filter by sport type (unless 'all')
        if (sportType !== 'all' && sportKeywords[sportType]) {
            const keywords = sportKeywords[sportType];
            allLocations = allLocations.filter(loc => {
                const searchText = (loc.name + ' ' + (loc.description || '')).toLowerCase();
                return keywords.some(kw => searchText.includes(kw.toLowerCase()));
            });
        }
        
        // Clear existing markers
        currentMap.eachLayer(layer => {
            if (layer instanceof L.Marker) currentMap.removeLayer(layer);
        });
        
        // Add markers with sport-specific icons
        allLocations.forEach(loc => {
            const popupContent = createLocationPopup(loc);
            const shortName = loc.name.length > 25 ? loc.name.substring(0, 23) + '...' : loc.name;
            const detectedSport = sportType === 'all' ? detectSportType(loc) : sportType;
            const iconClass = sportIcons[detectedSport] || 'fa-futbol';
            const pinColor = sportColors[detectedSport] || '#2ecc71';
            
            L.marker([loc.latitude, loc.longitude], {
                icon: L.divIcon({
                    className: 'gmap-marker',
                    html: `
                        <div class="gmap-pin-container" title="${loc.name}">
                            <div class="gmap-pin" style="background-color: ${pinColor};">
                                <i class="fas ${iconClass}"></i>
                            </div>
                            <div class="gmap-pin-tail" style="border-top-color: ${pinColor};"></div>
                            <div class="gmap-label">${shortName}</div>
                        </div>
                    `,
                    iconSize: [150, 60],
                    iconAnchor: [75, 45]
                })
            }).addTo(currentMap).bindPopup(popupContent, { maxWidth: 300 });
        });
        
        // Render info cards
        renderSportInfoCards(allLocations, infoId, sportType);
        
        // Fit bounds if locations exist
        if (allLocations.length > 0) {
            const bounds = L.latLngBounds(allLocations.map(loc => [loc.latitude, loc.longitude]));
            currentMap.fitBounds(bounds, { padding: [50, 50] });
        }
    });
}

function renderSportInfoCards(locations, containerId, sportType) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const iconClass = sportIcons[sportType] || 'fa-futbol';
    const pinColor = sportColors[sportType] || '#2ecc71';
    
    container.innerHTML = locations.map(loc => {
        const detectedSport = sportType === 'all' ? detectSportType(loc) : sportType;
        const locIcon = sportIcons[detectedSport] || 'fa-futbol';
        const locColor = sportColors[detectedSport] || '#2ecc71';
        
        return `
            <div class="location-info-card" onclick="showLocationDetails(${JSON.stringify(loc).replace(/"/g, '&quot;')})">
                <div class="info-card-icon" style="background: ${locColor};">
                    <i class="fas ${locIcon}"></i>
                </div>
                <div class="info-card-content">
                    <h4>${loc.name}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${loc.address}</p>
                    <div class="info-card-rating">
                        <span style="color: #f39c12;">${'★'.repeat(Math.round(loc.rating))}</span>
                        <span>${loc.rating}/5</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

let allHealthLocations = [];

function loadHealthMapLocations() {
    fetch('/api/locations?category=healthy_restaurant&country=Jordan')
        .then(res => res.json())
        .then(data => {
            allHealthLocations = data.locations || [];
            healthLocationsList = allHealthLocations;
            displayHealthLocationsOnMap(healthLocationsList);
        });
}

function createLocationPopup(loc) {
    const stars = '★'.repeat(Math.round(loc.rating)) + '☆'.repeat(5 - Math.round(loc.rating));
    const labels = currentLang === 'ar' ? {
        rating: 'التقييم',
        address: 'العنوان',
        hours: 'ساعات العمل',
        directions: 'الاتجاهات'
    } : {
        rating: 'Rating',
        address: 'Address',
        hours: 'Hours',
        directions: 'Get Directions'
    };
    
    // Use place name + address for Google Maps search so it shows the actual business
    const searchQuery = encodeURIComponent(`${loc.name}, ${loc.address}`);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${searchQuery}`;
    
    return `
        <div class="location-popup">
            <h4 style="margin: 0 0 8px 0; color: #2c3e50; font-size: 16px;">${loc.name}</h4>
            <p style="margin: 0 0 8px 0; color: #666; font-size: 13px;">${loc.description || ''}</p>
            <div style="margin-bottom: 6px;">
                <span style="color: #f39c12; font-size: 14px;">${stars}</span>
                <span style="color: #666; font-size: 12px;"> (${loc.rating}/5)</span>
            </div>
            <p style="margin: 0 0 6px 0; font-size: 12px; color: #555;">
                <i class="fas fa-map-marker-alt" style="color: #e74c3c; margin-right: 5px;"></i>
                ${loc.address}
            </p>
            <p style="margin: 0 0 10px 0; font-size: 12px; color: #555;">
                <i class="fas fa-clock" style="color: #3498db; margin-right: 5px;"></i>
                ${loc.hours || 'Hours not available'}
            </p>
            <a href="${mapsUrl}" 
               target="_blank" 
               style="display: inline-block; background: linear-gradient(135deg, #2ecc71, #3498db); color: white; padding: 8px 16px; border-radius: 20px; text-decoration: none; font-size: 12px; font-weight: 600;">
                <i class="fas fa-directions" style="margin-right: 5px;"></i>${labels.directions}
            </a>
        </div>
    `;
}

function displayHealthLocationsOnMap(locs) {
    healthMap.eachLayer(layer => {
        if (layer instanceof L.Marker) healthMap.removeLayer(layer);
    });
    locs.forEach(loc => {
        const popupContent = createLocationPopup(loc);
        const shortName = loc.name.length > 25 ? loc.name.substring(0, 23) + '...' : loc.name;
        const marker = L.marker([loc.latitude, loc.longitude], {
            icon: L.divIcon({
                className: 'gmap-marker',
                html: `
                    <div class="gmap-pin-container" title="${loc.name}">
                        <div class="gmap-pin" style="background-color: #f39c12;">
                            <i class="fas fa-utensils"></i>
                        </div>
                        <div class="gmap-pin-tail" style="border-top-color: #f39c12;"></div>
                        <div class="gmap-label">${shortName}</div>
                    </div>
                `,
                iconSize: [150, 60],
                iconAnchor: [75, 45]
            })
        }).addTo(healthMap).bindPopup(popupContent, { maxWidth: 300 });
    });
    renderHealthInfoCards(locs);
}

function filterHealthRestaurants() {
    const cityFilter = document.getElementById('health-city-filter').value.toLowerCase();
    const foodFilter = document.getElementById('health-food-filter').value.toLowerCase();
    
    let filtered = allHealthLocations;
    
    if (cityFilter) {
        filtered = filtered.filter(loc => loc.address.toLowerCase().includes(cityFilter));
    }
    
    if (foodFilter) {
        filtered = filtered.filter(loc => {
            const amenities = JSON.parse(loc.amenities || '[]');
            const desc = loc.description.toLowerCase();
            const name = loc.name.toLowerCase();
            
            switch(foodFilter) {
                case 'salad':
                    return amenities.some(a => a.toLowerCase().includes('salad') || a.toLowerCase().includes('bowl')) ||
                           desc.includes('salad') || desc.includes('bowl') || name.includes('bowl');
                case 'vegan':
                    return amenities.some(a => a.toLowerCase().includes('vegan') || a.toLowerCase().includes('vegetarian')) ||
                           desc.includes('vegan') || desc.includes('vegetarian');
                case 'grilled':
                    return amenities.some(a => a.toLowerCase().includes('grilled') || a.toLowerCase().includes('protein')) ||
                           desc.includes('grilled') || desc.includes('protein');
                case 'juice':
                    return amenities.some(a => a.toLowerCase().includes('juice') || a.toLowerCase().includes('smoothie')) ||
                           desc.includes('juice') || desc.includes('smoothie');
                case 'organic':
                    return amenities.some(a => a.toLowerCase().includes('organic') || a.toLowerCase().includes('local')) ||
                           desc.includes('organic') || desc.includes('locally sourced');
                case 'seafood':
                    return amenities.some(a => a.toLowerCase().includes('seafood') || a.toLowerCase().includes('fish')) ||
                           desc.includes('seafood') || desc.includes('fish');
                default:
                    return true;
            }
        });
    }
    
    healthLocationsList = filtered;
    displayHealthLocationsOnMap(filtered);
    
    if (filtered.length > 0 && healthMap) {
        const bounds = L.latLngBounds(filtered.map(loc => [loc.latitude, loc.longitude]));
        healthMap.fitBounds(bounds, { padding: [30, 30] });
    }
}

function resetHealthFilters() {
    document.getElementById('health-city-filter').value = '';
    document.getElementById('health-food-filter').value = '';
    healthLocationsList = allHealthLocations;
    displayHealthLocationsOnMap(allHealthLocations);
    if (healthMap) {
        healthMap.setView([31.5, 36.5], 7);
    }
}

function getSportTypeLabel(amenities) {
    try {
        const amen = typeof amenities === 'string' ? JSON.parse(amenities) : amenities;
        if (!amen || amen.length === 0) return '';
        
        const sportTypes = {
            'gym': { icon: 'fa-dumbbell', label: currentLang === 'ar' ? 'صالة رياضية' : 'Gym' },
            'cardio': { icon: 'fa-heartbeat', label: currentLang === 'ar' ? 'كارديو' : 'Cardio' },
            'swimming pool': { icon: 'fa-swimming-pool', label: currentLang === 'ar' ? 'سباحة' : 'Swimming' },
            'football': { icon: 'fa-futbol', label: currentLang === 'ar' ? 'كرة قدم' : 'Football' },
            'basketball': { icon: 'fa-basketball-ball', label: currentLang === 'ar' ? 'كرة سلة' : 'Basketball' },
            'tennis': { icon: 'fa-table-tennis', label: currentLang === 'ar' ? 'تنس' : 'Tennis' },
            'yoga': { icon: 'fa-spa', label: currentLang === 'ar' ? 'يوغا' : 'Yoga' },
            'martial arts': { icon: 'fa-fist-raised', label: currentLang === 'ar' ? 'فنون قتالية' : 'Martial Arts' },
            'boxing': { icon: 'fa-fist-raised', label: currentLang === 'ar' ? 'ملاكمة' : 'Boxing' },
            'crossfit': { icon: 'fa-dumbbell', label: currentLang === 'ar' ? 'كروسفت' : 'CrossFit' },
            'scuba diving': { icon: 'fa-water', label: currentLang === 'ar' ? 'غوص' : 'Diving' },
            'diving': { icon: 'fa-water', label: currentLang === 'ar' ? 'غوص' : 'Diving' },
            'rock climbing': { icon: 'fa-mountain', label: currentLang === 'ar' ? 'تسلق' : 'Climbing' },
            'bouldering': { icon: 'fa-mountain', label: currentLang === 'ar' ? 'تسلق' : 'Climbing' },
            'hiking': { icon: 'fa-hiking', label: currentLang === 'ar' ? 'مشي' : 'Hiking' },
            'horse riding': { icon: 'fa-horse', label: currentLang === 'ar' ? 'ركوب خيل' : 'Horse Riding' },
            'golf': { icon: 'fa-golf-ball', label: currentLang === 'ar' ? 'غولف' : 'Golf' },
            'water sports': { icon: 'fa-water', label: currentLang === 'ar' ? 'رياضات مائية' : 'Water Sports' },
            'running': { icon: 'fa-running', label: currentLang === 'ar' ? 'جري' : 'Running' },
            'cycling': { icon: 'fa-biking', label: currentLang === 'ar' ? 'دراجات' : 'Cycling' },
            'squash': { icon: 'fa-table-tennis', label: currentLang === 'ar' ? 'سكواش' : 'Squash' },
            'badminton': { icon: 'fa-table-tennis', label: currentLang === 'ar' ? 'ريشة طائرة' : 'Badminton' },
            'archery': { icon: 'fa-bullseye', label: currentLang === 'ar' ? 'رماية' : 'Archery' },
            'canyoning': { icon: 'fa-mountain', label: currentLang === 'ar' ? 'مغامرات' : 'Adventure' },
            'zumba': { icon: 'fa-music', label: currentLang === 'ar' ? 'زومبا' : 'Zumba' },
            'HIIT': { icon: 'fa-fire', label: currentLang === 'ar' ? 'تمارين مكثفة' : 'HIIT' }
        };
        
        for (const a of amen) {
            const lowerA = a.toLowerCase();
            for (const [key, value] of Object.entries(sportTypes)) {
                if (lowerA.includes(key)) {
                    return value;
                }
            }
        }
        return { icon: 'fa-running', label: currentLang === 'ar' ? 'رياضة' : 'Sports' };
    } catch (e) {
        return { icon: 'fa-running', label: currentLang === 'ar' ? 'رياضة' : 'Sports' };
    }
}


function renderHealthInfoCards(locs) {
    const container = document.getElementById('health-info');
    if (!container) return;
    container.innerHTML = locs.map(loc => `
        <div class="location-info-card" onclick="showLocationDetails(${JSON.stringify(loc).replace(/"/g, '&quot;')})">
            <h4>${loc.name}</h4>
            <div class="info-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${loc.address}</span>
            </div>
            <div class="info-item">
                <i class="fas fa-star"></i>
                <span>${getStarRating(loc.rating)} ${loc.rating}/5</span>
            </div>
            <div class="info-item">
                <i class="fas fa-phone"></i>
                <span>${loc.phone || 'N/A'}</span>
            </div>
            <div class="hours">${loc.hours}</div>
        </div>
    `).join('');
}

function setupEventListeners() {
    // Reset Profile Button
    const resetProfileBtn = document.getElementById('reset-profile');
    if (resetProfileBtn) {
        resetProfileBtn.addEventListener('click', () => {
            const isAr = currentLang === 'ar';
            const confirmMsg = isAr ? 'هل تريد إعادة تعيين ملفك الشخصي؟' : 'Do you want to reset your profile?';
            if (confirm(confirmMsg)) {
                localStorage.removeItem('madinti_user');
                localStorage.removeItem('madinti_user_profile');
                location.reload();
            }
        });
    }
    
    // BMI Info Popup
    const bmiInfoIcon = document.getElementById('bmi-info-icon');
    const bmiInfoPopup = document.getElementById('bmi-info-popup');
    const bmiPopupClose = document.getElementById('bmi-popup-close');
    
    if (bmiInfoIcon && bmiInfoPopup) {
        bmiInfoIcon.addEventListener('click', () => {
            // Apply translations before showing
            const isAr = currentLang === 'ar';
            document.getElementById('bmi-popup-title').textContent = isAr ? 'ما هو مؤشر كتلة الجسم؟' : 'What is BMI?';
            document.getElementById('bmi-popup-text').textContent = isAr ? 
                'مؤشر كتلة الجسم (BMI) يقيس إذا كان وزنك صحياً بالنسبة لطولك.' : 
                'BMI (Body Mass Index) measures if your weight is healthy for your height.';
            document.getElementById('bmi-underweight').textContent = isAr ? 'نقص الوزن' : 'Underweight';
            document.getElementById('bmi-normal').textContent = isAr ? 'طبيعي' : 'Normal';
            document.getElementById('bmi-overweight').textContent = isAr ? 'زيادة الوزن' : 'Overweight';
            document.getElementById('bmi-obese').textContent = isAr ? 'سمنة' : 'Obese';
            
            bmiInfoPopup.classList.remove('hidden');
        });
        
        if (bmiPopupClose) {
            bmiPopupClose.addEventListener('click', () => {
                bmiInfoPopup.classList.add('hidden');
            });
        }
        
        // Close when clicking outside
        bmiInfoPopup.addEventListener('click', (e) => {
            if (e.target === bmiInfoPopup) {
                bmiInfoPopup.classList.add('hidden');
            }
        });
    }
    
    // Onboarding Form
    const onboardingForm = document.getElementById('onboarding-form');
    if (onboardingForm) {
        onboardingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!validateHealthForm()) {
                return;
            }
            
            const formData = new FormData(this);
            const userData = {
                fullname: formData.get('fullname'),
                age: formData.get('age'),
                gender: formData.get('gender'),
                height: formData.get('height'),
                weight: formData.get('weight')
            };
            localStorage.setItem('madinti_user_profile', JSON.stringify(userData));
            
            const successMsg = document.getElementById('form-success');
            const isAr = currentLang === 'ar';
            if (successMsg) {
                successMsg.textContent = isAr ? 'تم حفظ ملفك الصحي بنجاح!' : 'Your health profile has been saved successfully.';
                successMsg.style.display = 'block';
            }
            
            setTimeout(() => {
                const streakData = JSON.parse(localStorage.getItem('madinti_streak') || '{"count": 0, "lastDate": null}');
                updateFlameSize(streakData.count);
                
                const overlay = document.getElementById('onboarding-overlay');
                if (overlay) overlay.style.display = 'none';
                loadHomePageBlocks();
                loadPersonalizedHealthAdvice();
            }, 1500);
        });
    }

    // AI Panel
    const aiClose = document.getElementById('ai-close');
    const aiPanel = document.getElementById('ai-panel');
    const chatbotIcon = document.getElementById('chatbot-icon');
    
    if (chatbotIcon && aiPanel) {
        chatbotIcon.addEventListener('click', () => {
            aiPanel.classList.add('open');
        });
    }
    
    if (aiClose) {
        aiClose.addEventListener('click', () => {
            aiPanel.classList.remove('open');
        });
    }

    document.querySelectorAll('.clickable-block').forEach(block => {
        block.addEventListener('click', function() {
            const navTo = this.dataset.navigate;
            if (navTo === 'sports-map') {
                navigateToSportsMap();
            } else if (navTo === 'health-map') {
                navigateToHealthMap();
            }
        });
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
            const targetSec = document.getElementById(`${section}-section`);
            if (targetSec) targetSec.classList.add('active');
            
            if (section === 'map') {
                if (!map) initMap();
                setTimeout(() => map.invalidateSize(), 100);
            }
            if (section === 'locations') {
                loadCategories();
                loadLocations();
            }
        });
    });
    
    const catList = document.getElementById('category-list');
    if (catList) {
        catList.addEventListener('click', function(e) {
            const btn = e.target.closest('.category-btn');
            if (btn) {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                loadLocations(btn.dataset.category);
            }
        });
    }
    
    const catFilter = document.getElementById('category-filter');
    if (catFilter) {
        catFilter.addEventListener('change', function() {
            loadLocations(this.value);
        });
    }
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            searchTimeout = setTimeout(async () => {
                if (query.length >= 2) {
                    try {
                        const response = await fetch(`/api/locations/search?q=${encodeURIComponent(query)}&country=Jordan`);
                        const data = await response.json();
                        if (data.success) {
                            renderLocationsList(data.locations);
                            updateMapMarkers(data.locations);
                        }
                    } catch (error) {
                        console.error('Search error:', error);
                    }
                } else if (query.length === 0) {
                    loadLocations();
                }
            }, 300);
        });
    }

    // Google Maps Search Integration
    const googleSearchBtn = document.getElementById('google-search-btn');
    const googleSearchInput = document.getElementById('google-search-input');
    if (googleSearchBtn && googleSearchInput) {
        googleSearchBtn.addEventListener('click', function() {
            const query = googleSearchInput.value.trim();
            if (query) {
                // Since we can't directly add external Google results to our DB without a backend sync,
                // we redirect to Google Maps for the specific query in Jordan.
                const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(query + " Jordan")}`;
                window.open(searchUrl, '_blank');
            }
        });
        googleSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') googleSearchBtn.click();
        });
    }
    
    const sendBtn = document.getElementById('send-btn');
    if (sendBtn) sendBtn.addEventListener('click', sendMessage);
    
    const chatIn = document.getElementById('chat-input');
    if (chatIn) {
        chatIn.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
    
    const closeMod = document.querySelector('.close-modal');
    if (closeMod) {
        closeMod.addEventListener('click', function() {
            document.getElementById('location-modal').classList.remove('active');
        });
    }
    
    const locModal = document.getElementById('location-modal');
    if (locModal) {
        locModal.addEventListener('click', function(e) {
            if (e.target === this) this.classList.remove('active');
        });
    }
    
    const aiPanelBtn = document.getElementById('ai-panel-btn');
    if (aiPanelBtn) aiPanelBtn.addEventListener('click', sendPanelMessage);
    
    const aiPanelInput = document.getElementById('ai-panel-input');
    if (aiPanelInput) {
        aiPanelInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendPanelMessage();
        });
    }

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    // Streak Tooltip Toggle
    const streakCard = document.getElementById('streak-card-mini');
    if (streakCard) {
        streakCard.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('show-tooltip');
        });
    }

    document.addEventListener('click', function() {
        if (streakCard) streakCard.classList.remove('show-tooltip');
    });

    // Re-open Onboarding
    const reopenBtn = document.getElementById('reopen-onboarding');
    if (reopenBtn) {
        reopenBtn.addEventListener('click', function() {
            const overlay = document.getElementById('onboarding-overlay');
            if (overlay) {
                overlay.style.display = 'flex';
                // Pre-fill form
                const userData = JSON.parse(localStorage.getItem('madinti_user_profile') || '{}');
                if (userData.age) document.getElementById('age').value = userData.age;
                if (userData.weight) document.getElementById('weight').value = userData.weight;
                if (userData.sex) document.getElementById('sex').value = userData.sex;
                if (userData.allergies) document.getElementById('allergies').value = userData.allergies;
            }
        });
    }
}

function sendPanelMessage() {
    const input = document.getElementById('ai-panel-input');
    const message = input.value.trim();
    if (!message) return;
    
    const responseDiv = document.getElementById('ai-chat-response');
    responseDiv.innerHTML = '<p>Thinking...</p>';
    responseDiv.classList.add('active');
    input.value = '';
    
    fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message, history: [], userProfile: getUserProfile(), lang: currentLang })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            responseDiv.innerHTML = `<p>${data.response}</p>`;
        } else {
            responseDiv.innerHTML = '<p>Error: Could not get response</p>';
        }
    });
}

async function loadHomePageBlocks() {
    loadSportsBlock();
    loadHealthBlock();
    loadAIAdvice();
}

async function loadAIAdvice() {
    const container = document.getElementById('ai-advice-container');
    if (!container) return;
    
    const userProfile = JSON.parse(localStorage.getItem('madinti_user_profile') || '{}');
    if (!userProfile.age) {
        container.innerHTML = '<p>Please complete the onboarding form to get personalized advice!</p>';
        return;
    }
    
    container.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Consulting our AI expert for your personalized plan...</p>';
    
    const prompt = `Based on my profile (Age: ${userProfile.age}, Weight: ${userProfile.weight}kg, Sex: ${userProfile.sex}, Allergies: ${userProfile.allergies || 'none'}), give me 3 brief health or sports tips for someone living in Jordan. Keep it friendly and motivational. Format as bullet points.`;
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: prompt, history: [], userProfile: getUserProfile(), lang: currentLang })
        });
        const data = await response.json();
        if (data.success) {
            const formattedAdvice = data.response.split('\n').filter(line => line.trim()).map(line => `
                <div class="advice-tip">
                    <i class="fas fa-check-circle"></i>
                    <span>${line.replace(/^[*-]\s*/, '')}</span>
                </div>
            `).join('');
            container.innerHTML = formattedAdvice;
        } else {
            container.innerHTML = '<p>Stay active and stay hydrated! Check back later for more specific tips.</p>';
        }
    } catch (error) {
        container.innerHTML = '<p>Keep moving! A healthy lifestyle starts with small steps.</p>';
    }
}

function loadSportsBlock() {
    const sportsCategories = [
        { id: 'gym', name: 'Gyms', icon: 'fa-dumbbell' },
        { id: 'walking_path', name: 'Walking Paths', icon: 'fa-route' },
        { id: 'sports_facility', name: 'Sports Facilities', icon: 'fa-futbol' }
    ];
    
    const catContainer = document.getElementById('sports-categories');
    if (catContainer) {
        catContainer.innerHTML = sportsCategories.map((cat, idx) => `
            <button class="category-filter-btn" data-sports-cat="${cat.id}" onclick="filterSportsCategory(this, '${cat.id}', true)">
                <i class="fas ${cat.icon}"></i> ${cat.name}
            </button>
        `).join('');
        
        filterSportsCategory(document.querySelector('[data-sports-cat="gym"]'), 'gym');
    }
}

function filterSportsCategory(btn, category, navigateToMap = false) {
    document.querySelectorAll('[data-sports-cat]').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    
    // If navigating to map, go to sports map section with category filter
    if (navigateToMap) {
        localStorage.setItem('selectedSportsCategory', category);
        navigateToSportsMap();
        return;
    }
    
    fetch(`/api/locations?category=${category}&country=Jordan`)
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('sports-block');
            if (container && data.locations) {
                const userProfile = JSON.parse(localStorage.getItem('madinti_user_profile') || '{}');
                let filteredLocations = [...data.locations];

                if (userProfile.age) {
                    const age = parseInt(userProfile.age);
                    filteredLocations = filteredLocations.sort((a, b) => {
                        let scoreA = 0;
                        let scoreB = 0;
                        if (age > 60) {
                            if (a.category === 'walking_path') scoreA += 2;
                            if (b.category === 'walking_path') scoreB += 2;
                        } else if (age < 18) {
                            if (a.category === 'sports_facility') scoreA += 2;
                            if (b.category === 'sports_facility') scoreB += 2;
                        }
                        return scoreB - scoreA;
                    });
                }

                container.innerHTML = filteredLocations.slice(0, 3).map(loc => `
                    <div class="location-item" onclick="showLocationDetails(${JSON.stringify(loc).replace(/"/g, '&quot;')}); event.stopPropagation();">
                        <h4>${loc.name}</h4>
                        <p class="address"><i class="fas fa-map-marker-alt"></i> ${loc.address}</p>
                        <span class="rating">${getStarRating(loc.rating)} ${loc.rating}/5</span>
                    </div>
                `).join('');
            }
        });
}

function loadHealthBlock() {
    const healthCategories = [
        { id: 'healthy_restaurant', name: 'Healthy Restaurants', icon: 'fa-utensils' }
    ];
    
    const catContainer = document.getElementById('health-categories');
    if (catContainer) {
        catContainer.innerHTML = healthCategories.map((cat, idx) => `
            <button class="category-filter-btn ${idx === 0 ? 'active' : ''}" data-health-cat="${cat.id}" onclick="filterHealthCategory(this, '${cat.id}')">
                <i class="fas ${cat.icon}"></i> ${cat.name}
            </button>
        `).join('');
        
        filterHealthCategory(document.querySelector('[data-health-cat="healthy_restaurant"]'), 'healthy_restaurant');
    }
}

function filterHealthCategory(btn, category) {
    document.querySelectorAll('[data-health-cat]').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    
    fetch(`/api/locations?category=${category}&country=Jordan`)
        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('health-block');
            if (container && data.locations) {
                const userProfile = JSON.parse(localStorage.getItem('madinti_user_profile') || '{}');
                let filteredLocations = [...data.locations];

                if (userProfile.allergies) {
                    const allergies = userProfile.allergies.toLowerCase();
                    filteredLocations = filteredLocations.sort((a, b) => {
                        let scoreA = 0;
                        let scoreB = 0;
                        const descA = a.description.toLowerCase();
                        const descB = b.description.toLowerCase();
                        if (descA.includes('healthy') || descA.includes('care')) scoreA += 1;
                        if (descB.includes('healthy') || descB.includes('care')) scoreB += 1;
                        if (allergies && !descA.includes(allergies)) scoreA += 2;
                        if (allergies && !descB.includes(allergies)) scoreB += 2;
                        return scoreB - scoreA;
                    });
                }

                container.innerHTML = filteredLocations.slice(0, 3).map(loc => `
                    <div class="location-item" onclick="showLocationDetails(${JSON.stringify(loc).replace(/"/g, '&quot;')}); event.stopPropagation();">
                        <h4>${loc.name}</h4>
                        <p class="address"><i class="fas fa-map-marker-alt"></i> ${loc.address}</p>
                        <span class="rating">${getStarRating(loc.rating)} ${loc.rating}/5</span>
                    </div>
                `).join('');
            }
        });
}

async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (!message) return;
    
    appendMessage('user', message);
    input.value = '';
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message, history: conversationHistory, userProfile: getUserProfile(), lang: currentLang })
        });
        const data = await response.json();
        if (data.success) {
            appendMessage('bot', data.response);
            conversationHistory.push({ role: 'user', parts: [message] });
            conversationHistory.push({ role: 'model', parts: [data.response] });
        }
    } catch (error) {
        appendMessage('bot', 'Sorry, I encountered an error. Please try again.');
    }
}

function sendHomeMessage() {
    const input = document.getElementById('home-chat-input');
    const message = input.value.trim();
    if (!message) return;
    
    const responseDiv = document.getElementById('home-chat-response');
    responseDiv.innerHTML = '<p>Thinking...</p>';
    responseDiv.classList.add('active');
    input.value = '';
    
    fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message, history: [], userProfile: getUserProfile(), lang: currentLang })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            responseDiv.innerHTML = `<p>${data.response}</p>`;
        } else {
            responseDiv.innerHTML = '<p>Error: Could not get response</p>';
        }
    });
}

function appendMessage(role, text) {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${role}`;
    msgDiv.innerHTML = `<div class="message-content"><p>${text}</p></div>`;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

let cameraStream = null;
let capturedImageData = null;

function checkIntroScreen() {
    const onboardingScreen = document.getElementById('onboarding-screen');
    const userData = localStorage.getItem('madinti_user');
    
    if (userData && onboardingScreen) {
        onboardingScreen.classList.add('hidden');
    }
}

function setupIntroScreen() {
    const onboardingScreen = document.getElementById('onboarding-screen');
    const onboardingForm = document.getElementById('onboarding-form');
    const onboardingLangToggle = document.getElementById('onboarding-lang-toggle');
    const activityBtns = document.querySelectorAll('.activity-btn');
    
    // Activity level selection
    activityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            activityBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            document.getElementById('user-activity').value = btn.dataset.level;
        });
    });
    
    // Form submission
    if (onboardingForm) {
        onboardingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const activity = document.getElementById('user-activity').value;
            if (!activity) {
                alert(currentLang === 'ar' ? 'الرجاء اختيار مستوى نشاطك' : 'Please select your activity level');
                return;
            }
            
            const userData = {
                name: document.getElementById('user-name').value,
                height: parseInt(document.getElementById('user-height').value),
                weight: parseInt(document.getElementById('user-weight').value),
                allergies: document.getElementById('user-allergies').value || '',
                activity: activity,
                bmi: calculateBMI(
                    parseInt(document.getElementById('user-weight').value),
                    parseInt(document.getElementById('user-height').value)
                ),
                createdAt: new Date().toISOString()
            };
            
            localStorage.setItem('madinti_user', JSON.stringify(userData));
            onboardingScreen.classList.add('hidden');
            updatePersonalizedGreeting();
            loadPersonalizedHealthAdvice();
        });
    }
    
    // Language toggle
    if (onboardingLangToggle) {
        onboardingLangToggle.addEventListener('click', () => {
            toggleLanguage();
            applyOnboardingTranslations();
        });
    }
    
    applyOnboardingTranslations();
}

function calculateBMI(weight, height) {
    const heightM = height / 100;
    return (weight / (heightM * heightM)).toFixed(1);
}

function updatePersonalizedGreeting() {
    const userData = JSON.parse(localStorage.getItem('madinti_user') || '{}');
    const mainTitle = document.getElementById('main-title');
    
    if (userData.name && mainTitle) {
        const isAr = currentLang === 'ar';
        mainTitle.textContent = isAr ? `مرحباً ${userData.name}` : `Welcome, ${userData.name}`;
    }
}

function applyOnboardingTranslations() {
    const isAr = currentLang === 'ar';
    
    document.body.classList.toggle('rtl', isAr);
    
    const tagline = document.getElementById('onboarding-tagline');
    if (tagline) tagline.textContent = isAr ? 'أخبرنا عن نفسك لتخصيص تجربتك' : 'Tell us about yourself to personalize your experience';
    
    const subtitle = document.getElementById('onboarding-subtitle');
    if (subtitle) subtitle.textContent = isAr ? 'Madinti' : 'مدينتي';
    
    const labelName = document.getElementById('label-name');
    if (labelName) labelName.textContent = isAr ? 'اسمك' : 'Your Name';
    
    const labelHeight = document.getElementById('label-height');
    if (labelHeight) labelHeight.textContent = isAr ? 'الطول (سم)' : 'Height (cm)';
    
    const labelWeight = document.getElementById('label-weight');
    if (labelWeight) labelWeight.textContent = isAr ? 'الوزن (كجم)' : 'Weight (kg)';
    
    const labelAllergies = document.getElementById('label-allergies');
    if (labelAllergies) labelAllergies.textContent = isAr ? 'الحساسية / الحالات الصحية' : 'Allergies / Health Conditions';
    
    const labelActivity = document.getElementById('label-activity');
    if (labelActivity) labelActivity.textContent = isAr ? 'ما مدى نشاطك؟' : 'How active are you?';
    
    const activitySedentary = document.getElementById('activity-sedentary');
    if (activitySedentary) activitySedentary.textContent = isAr ? 'خامل' : 'Sedentary';
    
    const activityLight = document.getElementById('activity-light');
    if (activityLight) activityLight.textContent = isAr ? 'خفيف' : 'Light';
    
    const activityModerate = document.getElementById('activity-moderate');
    if (activityModerate) activityModerate.textContent = isAr ? 'معتدل' : 'Moderate';
    
    const activityActive = document.getElementById('activity-active');
    if (activityActive) activityActive.textContent = isAr ? 'نشيط جداً' : 'Very Active';
    
    const btnText = document.getElementById('onboarding-btn-text');
    if (btnText) btnText.textContent = isAr ? 'ابدأ رحلتك' : 'Start Your Journey';
    
    const langText = document.getElementById('onboarding-lang-text');
    if (langText) langText.textContent = isAr ? 'English' : 'العربية';
    
    // Update placeholders
    const nameInput = document.getElementById('user-name');
    if (nameInput) nameInput.placeholder = isAr ? 'أدخل اسمك' : 'Enter your name';
    
    const allergiesInput = document.getElementById('user-allergies');
    if (allergiesInput) allergiesInput.placeholder = isAr ? 'مثال: فول سوداني، حساسية اللاكتوز، سكري' : 'e.g., peanuts, lactose intolerant, diabetes';
}

function applyFormTranslations() {
    const isAr = currentLang === 'ar';
    
    const formTitle = document.getElementById('form-title');
    if (formTitle) formTitle.textContent = isAr ? 'الملف الصحي' : 'Health Profile';
    
    const formSubtitle = document.getElementById('form-subtitle');
    if (formSubtitle) formSubtitle.textContent = isAr ? 'أدخل معلوماتك الصحية الأساسية' : 'Enter your basic health information';
    
    const labelFullname = document.getElementById('label-fullname');
    if (labelFullname) labelFullname.textContent = isAr ? 'الاسم' : 'Name';
    
    const labelAge = document.getElementById('label-age');
    if (labelAge) labelAge.textContent = isAr ? 'العمر' : 'Age';
    
    const labelGender = document.getElementById('label-gender');
    if (labelGender) labelGender.textContent = isAr ? 'الجنس' : 'Gender';
    
    const optionMale = document.getElementById('option-male');
    if (optionMale) optionMale.textContent = isAr ? 'ذكر' : 'Male';
    
    const optionFemale = document.getElementById('option-female');
    if (optionFemale) optionFemale.textContent = isAr ? 'أنثى' : 'Female';
    
    const labelHeight = document.getElementById('label-height');
    if (labelHeight) labelHeight.textContent = isAr ? 'الطول (سم)' : 'Height (cm)';
    
    const labelWeight = document.getElementById('label-weight');
    if (labelWeight) labelWeight.textContent = isAr ? 'الوزن (كجم)' : 'Weight (kg)';
    
    const fullnameInput = document.getElementById('fullname');
    if (fullnameInput) fullnameInput.placeholder = isAr ? 'أدخل اسمك' : 'Enter your name';
    
    const ageInput = document.getElementById('age');
    if (ageInput) ageInput.placeholder = isAr ? 'أدخل عمرك' : 'Enter your age';
    
    const heightInput = document.getElementById('height');
    if (heightInput) heightInput.placeholder = isAr ? 'الطول بالسنتيمتر' : 'Height in cm';
    
    const weightInput = document.getElementById('weight');
    if (weightInput) weightInput.placeholder = isAr ? 'الوزن بالكيلوجرام' : 'Weight in kg';
    
    const formSubmit = document.getElementById('form-submit');
    if (formSubmit) formSubmit.textContent = isAr ? 'حفظ' : 'Save Profile';
}

function validateHealthForm() {
    let isValid = true;
    const isAr = currentLang === 'ar';
    
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-group input, .form-group select').forEach(el => el.classList.remove('error'));
    
    const fields = [
        { id: 'fullname', errorId: 'error-fullname', msgEn: 'Please enter your name', msgAr: 'يرجى إدخال اسمك' },
        { id: 'age', errorId: 'error-age', msgEn: 'Please enter your age', msgAr: 'يرجى إدخال عمرك' },
        { id: 'gender', errorId: 'error-gender', msgEn: 'Please select gender', msgAr: 'يرجى اختيار الجنس' },
        { id: 'height', errorId: 'error-height', msgEn: 'Please enter your height', msgAr: 'يرجى إدخال طولك' },
        { id: 'weight', errorId: 'error-weight', msgEn: 'Please enter your weight', msgAr: 'يرجى إدخال وزنك' }
    ];
    
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const error = document.getElementById(field.errorId);
        
        if (!input || !input.value || input.value.trim() === '') {
            if (error) error.textContent = isAr ? field.msgAr : field.msgEn;
            if (input) input.classList.add('error');
            isValid = false;
        }
    });
    
    return isValid;
}

function applyFoodCameraTranslations() {
    if (typeof applyMealTrackerTranslations === 'function') {
        applyMealTrackerTranslations();
    }
    
    const isAr = currentLang === 'ar';
    
    const backTexts = document.querySelectorAll('.back-text');
    backTexts.forEach(el => el.textContent = isAr ? 'العودة للرئيسية' : 'Back to Home');
    
    const homeNav = document.querySelector('[data-page="home"] span');
    if (homeNav) homeNav.textContent = isAr ? 'المواقع' : 'Locations';
    
    const scanNav = document.querySelector('[data-page="food-camera"] span');
    if (scanNav) scanNav.textContent = isAr ? 'متتبع الوجبات' : 'Meal Tracker';
}

function applyAIPageTranslations() {
    const isAr = currentLang === 'ar';
    
    const title = document.getElementById('ai-page-title');
    if (title) title.textContent = isAr ? 'مساعد الصحة الذكي' : 'AI Health Assistant';
    
    const desc = document.getElementById('ai-page-desc');
    if (desc) desc.textContent = isAr ? 'اسألني أي شيء عن الصحة واللياقة والمواقع الرياضية في الأردن!' : 'Ask me anything about health, fitness, and sports locations in Jordan!';
    
    const input = document.getElementById('ai-page-input');
    if (input) input.placeholder = isAr ? 'اسأل عن الصحة واللياقة...' : 'Ask about health & fitness...';
    
    const welcomeMsg = document.getElementById('ai-welcome-msg');
    if (welcomeMsg) welcomeMsg.textContent = isAr ? 'مرحباً! أنا مساعدك الصحي الذكي. اسألني عن الجيم والمطاعم الصحية ومسارات المشي أو احصل على نصائح صحية مخصصة!' : 'Hello! I\'m your AI health assistant. Ask me about gyms, healthy restaurants, walking paths, or get personalized health advice!';
}

function setupAIPage() {
    const sendBtn = document.getElementById('ai-page-send');
    const input = document.getElementById('ai-page-input');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendAIMessage);
    }
    
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
}

function getUserProfile() {
    return JSON.parse(localStorage.getItem('madinti_user_profile') || '{}');
}

async function sendAIMessage() {
    const input = document.getElementById('ai-page-input');
    const messagesContainer = document.getElementById('ai-messages');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    const userDiv = document.createElement('div');
    userDiv.className = 'ai-message user';
    userDiv.innerHTML = `<i class="fas fa-user"></i><div class="message-content">${message}</div>`;
    messagesContainer.appendChild(userDiv);
    
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Add loading message
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'ai-message bot';
    loadingDiv.innerHTML = `<i class="fas fa-robot"></i><div class="message-content"><i class="fas fa-spinner fa-spin"></i> ${currentLang === 'ar' ? 'جاري التفكير...' : 'Thinking...'}</div>`;
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, lang: currentLang, userProfile: getUserProfile() })
        });
        
        const data = await response.json();
        loadingDiv.remove();
        
        const botDiv = document.createElement('div');
        botDiv.className = 'ai-message bot';
        botDiv.innerHTML = `<i class="fas fa-robot"></i><div class="message-content">${data.response || data.error}</div>`;
        messagesContainer.appendChild(botDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    } catch (error) {
        loadingDiv.remove();
        const errorDiv = document.createElement('div');
        errorDiv.className = 'ai-message bot';
        errorDiv.innerHTML = `<i class="fas fa-robot"></i><div class="message-content">${currentLang === 'ar' ? 'عذراً، حدث خطأ. حاول مرة أخرى.' : 'Sorry, an error occurred. Please try again.'}</div>`;
        messagesContainer.appendChild(errorDiv);
    }
}

async function startCamera() {
    const video = document.getElementById('camera-preview');
    const capturedImage = document.getElementById('captured-image');
    const cameraContainer = document.querySelector('.camera-container');
    
    if (capturedImage) capturedImage.style.display = 'none';
    if (video) video.style.display = 'block';
    
    try {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
        }
        
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error('NotSupported');
        }
        
        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } }
        });
        
        if (video) {
            video.srcObject = cameraStream;
        }
    } catch (error) {
        console.error('Camera error:', error);
        let errorMessage = '';
        
        if (error.name === 'NotAllowedError' || error.message === 'Permission denied') {
            errorMessage = currentLang === 'ar' 
                ? 'تم رفض إذن الكاميرا. يرجى السماح بالوصول للكاميرا في إعدادات المتصفح.' 
                : 'Camera permission denied. Please allow camera access in your browser settings.';
        } else if (error.name === 'NotFoundError' || error.message === 'NotSupported') {
            errorMessage = currentLang === 'ar' 
                ? 'لم يتم العثور على كاميرا. يرجى استخدام جهاز مع كاميرا.' 
                : 'No camera found. Please use a device with a camera.';
        } else if (error.name === 'NotReadableError') {
            errorMessage = currentLang === 'ar' 
                ? 'الكاميرا قيد الاستخدام بواسطة تطبيق آخر.' 
                : 'Camera is being used by another application.';
        } else {
            errorMessage = currentLang === 'ar' 
                ? 'لا يمكن الوصول إلى الكاميرا. حاول مرة أخرى.' 
                : 'Could not access camera. Please try again.';
        }
        
        if (cameraContainer) {
            cameraContainer.innerHTML = `
                <div style="text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-camera-slash" style="font-size: 48px; margin-bottom: 16px; color: #ccc;"></i>
                    <p style="margin-bottom: 16px;">${errorMessage}</p>
                    <label for="file-upload" class="btn" style="cursor: pointer; background: var(--primary); color: white; padding: 12px 24px; border-radius: 8px;">
                        <i class="fas fa-upload"></i> ${currentLang === 'ar' ? 'رفع صورة' : 'Upload Photo'}
                    </label>
                    <input type="file" id="file-upload" accept="image/*" style="display: none;" onchange="handleFileUpload(event)">
                </div>
            `;
        }
    }
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        capturedImageData = e.target.result;
        const capturedImage = document.getElementById('captured-image');
        const captureBtn = document.getElementById('capture-btn');
        const retakeBtn = document.getElementById('retake-btn');
        const analyzeBtn = document.getElementById('analyze-btn');
        
        if (capturedImage) {
            capturedImage.src = capturedImageData;
            capturedImage.style.display = 'block';
        }
        
        if (captureBtn) captureBtn.style.display = 'none';
        if (retakeBtn) retakeBtn.style.display = 'inline-flex';
        if (analyzeBtn) analyzeBtn.style.display = 'inline-flex';
    };
    reader.readAsDataURL(file);
}

function capturePhoto() {
    const video = document.getElementById('camera-preview');
    const canvas = document.getElementById('camera-canvas');
    const capturedImage = document.getElementById('captured-image');
    const captureBtn = document.getElementById('capture-btn');
    const retakeBtn = document.getElementById('retake-btn');
    const analyzeBtn = document.getElementById('analyze-btn');
    
    if (!video || !canvas) return;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    
    capturedImageData = canvas.toDataURL('image/jpeg', 0.8);
    
    if (capturedImage) {
        capturedImage.src = capturedImageData;
        capturedImage.style.display = 'block';
    }
    
    video.style.display = 'none';
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
    }
    
    if (captureBtn) captureBtn.style.display = 'none';
    if (retakeBtn) retakeBtn.style.display = 'inline-flex';
    if (analyzeBtn) analyzeBtn.style.display = 'inline-flex';
}

function retakePhoto() {
    const captureBtn = document.getElementById('capture-btn');
    const retakeBtn = document.getElementById('retake-btn');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resultsDiv = document.getElementById('food-results');
    
    if (captureBtn) captureBtn.style.display = 'inline-flex';
    if (retakeBtn) retakeBtn.style.display = 'none';
    if (analyzeBtn) analyzeBtn.style.display = 'none';
    if (resultsDiv) resultsDiv.style.display = 'none';
    
    capturedImageData = null;
    startCamera();
}

let lastAnalyzedFood = null;
let selectedMealType = 'breakfast';

async function analyzeFood() {
    if (!capturedImageData) return;
    
    const analyzeBtn = document.getElementById('analyze-btn');
    const resultsDiv = document.getElementById('food-results');
    const resultsContent = document.getElementById('results-content');
    const addToMealBtn = document.getElementById('add-to-meal-btn');
    
    if (analyzeBtn) {
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>${currentLang === 'ar' ? 'جاري التحليل...' : 'Analyzing...'}</span>`;
    }
    
    try {
        const response = await fetch('/api/analyze-food', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: capturedImageData, lang: currentLang })
        });
        
        const data = await response.json();
        
        if (data.success && resultsContent) {
            resultsContent.innerHTML = `<div class="food-analysis">${data.analysis.replace(/\n/g, '<br>')}</div>`;
            if (resultsDiv) resultsDiv.style.display = 'block';
            
            // Extract calories from analysis and store for adding to meal
            const calorieMatch = data.analysis.match(/TOTAL CALORIES[:\s]*(\d+)/i) || 
                                 data.analysis.match(/(\d+)\s*kcal/i) ||
                                 data.analysis.match(/السعرات[:\s]*(\d+)/);
            const foodMatch = data.analysis.match(/FOOD ITEMS[:\s]*([^\n]+)/i) ||
                              data.analysis.match(/الأطعمة[:\s]*([^\n]+)/);
            
            if (calorieMatch) {
                lastAnalyzedFood = {
                    calories: parseInt(calorieMatch[1]),
                    name: foodMatch ? foodMatch[1].trim().substring(0, 50) : (currentLang === 'ar' ? 'طعام' : 'Food item'),
                    timestamp: Date.now()
                };
                if (addToMealBtn) addToMealBtn.style.display = 'flex';
            } else {
                lastAnalyzedFood = null;
                if (addToMealBtn) addToMealBtn.style.display = 'none';
            }
        } else {
            resultsContent.innerHTML = `<p>${currentLang === 'ar' ? 'تعذر تحليل الصورة' : 'Could not analyze the image'}</p>`;
            if (resultsDiv) resultsDiv.style.display = 'block';
            lastAnalyzedFood = null;
            if (addToMealBtn) addToMealBtn.style.display = 'none';
        }
    } catch (error) {
        console.error('Analysis error:', error);
        if (resultsContent) {
            resultsContent.innerHTML = `<p>${currentLang === 'ar' ? 'حدث خطأ' : 'An error occurred'}</p>`;
        }
        if (resultsDiv) resultsDiv.style.display = 'block';
        lastAnalyzedFood = null;
        if (addToMealBtn) addToMealBtn.style.display = 'none';
    } finally {
        if (analyzeBtn) {
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = `<i class="fas fa-search"></i> <span id="analyze-text">${currentLang === 'ar' ? 'تحليل الطعام' : 'Analyze Food'}</span>`;
        }
    }
}

function setupFoodCamera() {
    const captureBtn = document.getElementById('capture-btn');
    const retakeBtn = document.getElementById('retake-btn');
    const analyzeBtn = document.getElementById('analyze-btn');
    
    if (captureBtn) captureBtn.addEventListener('click', capturePhoto);
    if (retakeBtn) retakeBtn.addEventListener('click', retakePhoto);
    if (analyzeBtn) analyzeBtn.addEventListener('click', analyzeFood);
}

let stepCount = 0;
let stepGoal = 10000;
let isTracking = false;
let stepTrackingInterval = null;

// Samsung Health-like step detection
// Uses 10-step confirmation like Samsung Health
const STEP_CONFIRMATION_COUNT = 10; // Samsung uses 10 steps before counting
const STEP_MIN_INTERVAL = 250; // ms - minimum time between steps
const STEP_MAX_INTERVAL = 2000; // ms - maximum time between steps for walking
const STEP_THRESHOLD = 1.2; // Lower threshold - Samsung is more sensitive
const WALKING_TIMEOUT = 3000; // ms - reset walking state after this idle time

// Low-pass filter for gravity separation
let gravity = { x: 0, y: 0, z: 0 };
const ALPHA = 0.8;

// Step detection state
let lastStepTime = 0;
let pendingSteps = 0; // Steps waiting for confirmation
let isWalkingConfirmed = false;
let lastMagnitude = 0;
let peakDetected = false;
let lastPeakTime = 0;

function initializeSteps() {
    const savedSteps = localStorage.getItem('madinti_steps');
    const savedDate = localStorage.getItem('madinti_steps_date');
    const today = new Date().toDateString();
    
    if (savedDate === today && savedSteps) {
        stepCount = parseInt(savedSteps);
    } else {
        stepCount = 0;
        localStorage.setItem('madinti_steps_date', today);
    }
    
    updateStepDisplay();
}

function navigateToSteps() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('steps-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-page="steps"]').classList.add('active');
    
    // Show bottom nav
    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) bottomNav.style.display = 'flex';
    
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
    
    initializeSteps();
    applyStepsTranslations();
}

function applyStepsTranslations() {
    const isAr = currentLang === 'ar';
    
    const title = document.getElementById('steps-title');
    if (title) title.textContent = isAr ? 'عداد الخطوات' : 'Step Counter';
    
    const desc = document.getElementById('steps-desc');
    if (desc) desc.textContent = isAr ? 'تتبع خطواتك اليومية وابقَ نشيطاً!' : 'Track your daily steps and stay active!';
    
    const stepsLabel = document.getElementById('steps-label');
    if (stepsLabel) stepsLabel.textContent = isAr ? 'خطوة' : 'steps';
    
    const goalText = document.getElementById('goal-text');
    if (goalText) goalText.textContent = isAr ? 'الهدف اليومي:' : 'Daily Goal:';
    
    const calLabel = document.getElementById('cal-label');
    if (calLabel) calLabel.textContent = isAr ? 'سعرات' : 'Calories';
    
    const distLabel = document.getElementById('dist-label');
    if (distLabel) distLabel.textContent = isAr ? 'كم' : 'km';
    
    const timeLabel = document.getElementById('time-label');
    if (timeLabel) timeLabel.textContent = isAr ? 'دقيقة' : 'min';
    
    const trackingText = document.getElementById('tracking-text');
    if (trackingText) {
        if (isTracking) {
            trackingText.textContent = isAr ? 'إيقاف التتبع' : 'Stop Tracking';
        } else {
            trackingText.textContent = isAr ? 'بدء التتبع' : 'Start Tracking';
        }
    }
    
    const resetText = document.getElementById('reset-text');
    if (resetText) resetText.textContent = isAr ? 'إعادة تعيين' : 'Reset';
    
    const manualInput = document.getElementById('manual-steps');
    if (manualInput) manualInput.placeholder = isAr ? 'أضف خطوات يدوياً' : 'Add steps manually';
    
    const stepsNav = document.querySelector('[data-page="steps"] span');
    if (stepsNav) stepsNav.textContent = isAr ? 'الخطوات' : 'Steps';
}

function updateStepDisplay() {
    const countEl = document.getElementById('step-count');
    const progressCircle = document.getElementById('progress-circle');
    const caloriesEl = document.getElementById('calories-burned');
    const distanceEl = document.getElementById('distance-walked');
    const timeEl = document.getElementById('active-time');
    
    if (countEl) countEl.textContent = stepCount.toLocaleString();
    
    if (progressCircle) {
        const circumference = 565.48;
        const progress = Math.min(stepCount / stepGoal, 1);
        const offset = circumference - (progress * circumference);
        progressCircle.style.strokeDashoffset = offset;
    }
    
    if (caloriesEl) {
        const calories = Math.round(stepCount * 0.04);
        caloriesEl.textContent = calories;
    }
    
    if (distanceEl) {
        const distance = (stepCount * 0.0007).toFixed(2);
        distanceEl.textContent = distance;
    }
    
    if (timeEl) {
        const minutes = Math.round(stepCount / 100);
        timeEl.textContent = minutes;
    }
    
    localStorage.setItem('madinti_steps', stepCount.toString());
}

function toggleStepTracking() {
    isTracking = !isTracking;
    
    if (isTracking) {
        startMotionTracking();
    } else {
        stopMotionTracking();
    }
    updateTrackingButton();
}

function startMotionTracking() {
    if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission === 'function') {
        DeviceMotionEvent.requestPermission()
            .then(response => {
                if (response === 'granted') {
                    localStorage.setItem('madinti_motion_permission', 'granted');
                    window.addEventListener('devicemotion', handleMotion);
                } else {
                    localStorage.setItem('madinti_motion_permission', 'denied');
                    alert(currentLang === 'ar' ? 'يرجى السماح بالوصول للحركة' : 'Please allow motion access');
                    isTracking = false;
                    updateTrackingButton();
                }
            })
            .catch((err) => {
                console.log('Motion permission error:', err);
                localStorage.setItem('madinti_motion_permission', 'granted');
                window.addEventListener('devicemotion', handleMotion);
            });
    } else if (window.DeviceMotionEvent) {
        localStorage.setItem('madinti_motion_permission', 'granted');
        window.addEventListener('devicemotion', handleMotion);
    } else {
        alert(currentLang === 'ar' ? 'جهازك لا يدعم مستشعر الحركة' : 'Your device does not support motion sensors');
        isTracking = false;
        updateTrackingButton();
    }
}

function stopMotionTracking() {
    if (window.DeviceMotionEvent) {
        window.removeEventListener('devicemotion', handleMotion);
    }
    if (stepTrackingInterval) {
        clearInterval(stepTrackingInterval);
        stepTrackingInterval = null;
    }
}

function handleMotion(event) {
    const acc = event.accelerationIncludingGravity;
    if (!acc || acc.x === null || acc.y === null || acc.z === null) return;
    
    const now = Date.now();
    
    // Low-pass filter to extract gravity
    gravity.x = ALPHA * gravity.x + (1 - ALPHA) * acc.x;
    gravity.y = ALPHA * gravity.y + (1 - ALPHA) * acc.y;
    gravity.z = ALPHA * gravity.z + (1 - ALPHA) * acc.z;
    
    // Remove gravity to get linear acceleration
    const linearX = acc.x - gravity.x;
    const linearY = acc.y - gravity.y;
    const linearZ = acc.z - gravity.z;
    
    // Calculate magnitude (Samsung uses total magnitude)
    const magnitude = Math.sqrt(linearX * linearX + linearY * linearY + linearZ * linearZ);
    
    const timeSinceLastStep = now - lastStepTime;
    const timeSinceLastPeak = now - lastPeakTime;
    
    // Reset walking if idle too long
    if (timeSinceLastStep > WALKING_TIMEOUT && isWalkingConfirmed) {
        isWalkingConfirmed = false;
        pendingSteps = 0;
    }
    
    // Peak detection - looking for the bounce pattern of walking
    // Detect when magnitude rises above threshold then falls below
    if (!peakDetected && magnitude > STEP_THRESHOLD && lastMagnitude <= STEP_THRESHOLD) {
        // Rising edge detected
        peakDetected = true;
    } else if (peakDetected && magnitude < STEP_THRESHOLD * 0.6) {
        // Falling edge - complete step cycle detected
        peakDetected = false;
        
        // Check timing is valid for walking
        if (timeSinceLastPeak >= STEP_MIN_INTERVAL) {
            lastPeakTime = now;
            
            // Check if this could be a valid walking step
            if (timeSinceLastStep <= STEP_MAX_INTERVAL || lastStepTime === 0) {
                
                if (isWalkingConfirmed) {
                    // Already confirmed walking - count immediately
                    stepCount++;
                    lastStepTime = now;
                    updateStepDisplay();
                    
                    if (navigator.vibrate) {
                        navigator.vibrate(10);
                    }
                } else {
                    // Not yet confirmed - accumulate pending steps
                    pendingSteps++;
                    lastStepTime = now;
                    
                    // Samsung Health requires 10 continuous steps to confirm walking
                    if (pendingSteps >= STEP_CONFIRMATION_COUNT) {
                        // Confirmed! Add all pending steps
                        isWalkingConfirmed = true;
                        stepCount += pendingSteps;
                        pendingSteps = 0;
                        updateStepDisplay();
                        
                        if (navigator.vibrate) {
                            navigator.vibrate([20, 50, 20]);
                        }
                    }
                }
            } else {
                // Gap too long - reset pending
                pendingSteps = 1;
                lastStepTime = now;
            }
        }
    }
    
    lastMagnitude = magnitude;
}

function resetSteps() {
    stepCount = 0;
    pendingSteps = 0;
    isWalkingConfirmed = false;
    lastStepTime = 0;
    lastMagnitude = 0;
    peakDetected = false;
    lastPeakTime = 0;
    gravity = { x: 0, y: 0, z: 0 };
    updateStepDisplay();
    localStorage.setItem('madinti_steps', '0');
}

function addManualSteps() {
    const input = document.getElementById('manual-steps');
    const value = parseInt(input.value);
    
    if (value && value > 0) {
        stepCount += value;
        updateStepDisplay();
        input.value = '';
    }
}

function autoStartStepTracking() {
    const hasPermission = localStorage.getItem('madinti_motion_permission');
    if (hasPermission === 'granted' && !isTracking) {
        isTracking = true;
        startMotionTrackingDirect();
        updateTrackingButton();
    }
}

function updateTrackingButton() {
    const btn = document.getElementById('start-tracking-btn');
    if (btn) {
        const icon = btn.querySelector('i');
        const text = document.getElementById('tracking-text');
        const isAr = currentLang === 'ar';
        
        if (isTracking) {
            btn.classList.add('tracking');
            if (icon) icon.className = 'fas fa-stop';
            if (text) text.textContent = isAr ? 'إيقاف التتبع' : 'Stop Tracking';
        } else {
            btn.classList.remove('tracking');
            if (icon) icon.className = 'fas fa-play';
            if (text) text.textContent = isAr ? 'بدء التتبع' : 'Start Tracking';
        }
    }
}

function startMotionTrackingDirect() {
    if (window.DeviceMotionEvent) {
        window.addEventListener('devicemotion', handleMotion);
    }
}

function calculateBMI(weight, height) {
    const heightM = height / 100;
    return weight / (heightM * heightM);
}

function getBMICategory(bmi) {
    if (bmi < 18.5) return 'underweight';
    if (bmi < 25) return 'normal';
    if (bmi < 30) return 'overweight';
    return 'obese';
}

async function loadPersonalizedHealthAdvice() {
    const loadingEl = document.getElementById('health-loading');
    const resultEl = document.getElementById('health-result');
    const noDataEl = document.getElementById('health-no-data');
    const statusSection = document.getElementById('health-status-section');
    
    if (!statusSection) return;
    
    const userData = JSON.parse(localStorage.getItem('madinti_user') || '{}');
    const isAr = currentLang === 'ar';
    
    // Check if user has completed onboarding
    if (!userData.weight || !userData.height) {
        if (loadingEl) loadingEl.style.display = 'none';
        if (resultEl) resultEl.style.display = 'none';
        if (noDataEl) {
            noDataEl.style.display = 'flex';
            const noDataText = document.getElementById('no-data-text');
            if (noDataText) noDataText.textContent = isAr ? 
                'أكمل نموذج التسجيل لرؤية تحليل صحتك' : 
                'Complete the onboarding form to see your health analysis';
        }
        return;
    }
    
    // Show loading
    if (loadingEl) loadingEl.style.display = 'flex';
    if (resultEl) resultEl.style.display = 'none';
    if (noDataEl) noDataEl.style.display = 'none';
    
    const weight = parseFloat(userData.weight);
    const height = parseFloat(userData.height);
    const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);
    const activity = userData.activity || 'moderate';
    const allergies = userData.allergies || '';
    const name = userData.name || '';
    
    // Determine health status based on BMI
    let statusClass, statusIcon, statusText;
    
    if (bmi < 18.5) {
        statusClass = 'warning';
        statusIcon = 'fa-exclamation-triangle';
        statusText = isAr ? 'نقص الوزن' : 'Underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        statusClass = 'normal';
        statusIcon = 'fa-check-circle';
        statusText = isAr ? 'طبيعي' : 'Normal';
    } else if (bmi >= 25 && bmi < 30) {
        statusClass = 'warning';
        statusIcon = 'fa-exclamation-triangle';
        statusText = isAr ? 'زيادة الوزن' : 'Overweight';
    } else {
        statusClass = 'danger';
        statusIcon = 'fa-times-circle';
        statusText = isAr ? 'سمنة - خطر صحي' : 'Obese - Health Risk';
    }
    
    // Update BMI display
    const bmiCircle = document.getElementById('bmi-circle');
    const bmiValue = document.getElementById('bmi-value');
    const statusBadge = document.getElementById('status-badge');
    const statusTextEl = document.getElementById('status-text');
    
    if (bmiCircle) {
        bmiCircle.className = 'bmi-circle ' + statusClass;
    }
    if (bmiValue) bmiValue.textContent = bmi;
    if (statusBadge) {
        statusBadge.className = 'status-badge ' + statusClass;
        statusBadge.innerHTML = `<i class="fas ${statusIcon}"></i><span id="status-text">${statusText}</span>`;
    }
    
    // Call AI for personalized health analysis
    try {
        const prompt = isAr ? 
            `أنت مستشار صحي. قم بتحليل الحالة الصحية لهذا الشخص بناءً على البيانات التالية:
            - الاسم: ${name}
            - الطول: ${height} سم
            - الوزن: ${weight} كجم
            - مؤشر كتلة الجسم: ${bmi}
            - مستوى النشاط: ${activity}
            - الحساسية/الحالات الصحية: ${allergies || 'لا يوجد'}
            
            قدم تحليلاً مختصراً (3-4 جمل) يتضمن:
            1. وصف الحالة الصحية الحالية
            2. هل الوضع طبيعي أم يحتاج انتباه
            3. نصيحة واحدة مهمة للتحسين` :
            `You are a health advisor. Analyze this person's health state based on the following data:
            - Name: ${name}
            - Height: ${height} cm
            - Weight: ${weight} kg
            - BMI: ${bmi}
            - Activity level: ${activity}
            - Allergies/Health conditions: ${allergies || 'None'}
            
            Provide a brief analysis (3-4 sentences) that includes:
            1. Description of current health state
            2. Whether the situation is normal or needs attention
            3. One important tip for improvement`;
        
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: prompt, history: [], userProfile: getUserProfile(), lang: currentLang })
        });
        
        const data = await response.json();
        const adviceTextEl = document.getElementById('health-advice-text');
        
        if (data.response && !data.response.includes('error') && !data.response.includes('Error')) {
            if (adviceTextEl) adviceTextEl.textContent = data.response;
        } else {
            // Fallback to static advice if AI fails
            if (adviceTextEl) {
                adviceTextEl.textContent = getStaticHealthAdvice(bmi, isAr, activity);
            }
        }
    } catch (error) {
        console.error('Health analysis error:', error);
        const adviceTextEl = document.getElementById('health-advice-text');
        if (adviceTextEl) {
            adviceTextEl.textContent = getStaticHealthAdvice(bmi, isAr, activity);
        }
    }
    
    // Show result, hide loading
    if (loadingEl) loadingEl.style.display = 'none';
    if (resultEl) resultEl.style.display = 'flex';
}

function getStaticHealthAdvice(bmi, isAr, activity) {
    const bmiNum = parseFloat(bmi);
    
    if (bmiNum < 18.5) {
        return isAr ? 
            `مؤشر كتلة جسمك ${bmi} يشير إلى نقص في الوزن. يُنصح بزيادة السعرات الحرارية الصحية وتناول البروتين. استشر أخصائي تغذية للحصول على خطة غذائية مناسبة.` :
            `Your BMI of ${bmi} indicates you are underweight. Consider increasing healthy calorie intake and protein consumption. Consult a nutritionist for a personalized meal plan.`;
    } else if (bmiNum < 25) {
        return isAr ?
            `مؤشر كتلة جسمك ${bmi} في النطاق الطبيعي. حالتك الصحية جيدة! حافظ على نشاطك البدني وتناول غذاء متوازن للبقاء بصحة جيدة.` :
            `Your BMI of ${bmi} is in the normal range. Your health state is good! Maintain your physical activity and balanced diet to stay healthy.`;
    } else if (bmiNum < 30) {
        return isAr ?
            `مؤشر كتلة جسمك ${bmi} يشير إلى زيادة في الوزن. يُنصح بزيادة النشاط البدني وتقليل السعرات الحرارية. المشي 30 دقيقة يومياً يمكن أن يساعد كثيراً.` :
            `Your BMI of ${bmi} indicates you are overweight. Consider increasing physical activity and reducing calorie intake. Walking 30 minutes daily can help significantly.`;
    } else {
        return isAr ?
            `مؤشر كتلة جسمك ${bmi} يشير إلى سمنة، وهي حالة تتطلب اهتماماً. يُنصح بشدة باستشارة طبيب أو أخصائي تغذية لوضع خطة صحية آمنة.` :
            `Your BMI of ${bmi} indicates obesity, which requires attention. It is strongly recommended to consult a doctor or nutritionist for a safe health plan.`;
    }
}

// Meal Tracking System
const DAILY_CALORIE_GOAL = 2000;

function getMealData() {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('madinti_meals_date');
    
    if (savedDate !== today) {
        localStorage.setItem('madinti_meals_date', today);
        localStorage.setItem('madinti_meals', JSON.stringify({
            breakfast: [],
            lunch: [],
            snack: [],
            dinner: []
        }));
    }
    
    const meals = localStorage.getItem('madinti_meals');
    return meals ? JSON.parse(meals) : { breakfast: [], lunch: [], snack: [], dinner: [] };
}

function saveMealData(meals) {
    localStorage.setItem('madinti_meals', JSON.stringify(meals));
}

function getMealCalories(meals, mealType) {
    return meals[mealType].reduce((sum, item) => sum + item.calories, 0);
}

function getTotalDailyCalories(meals) {
    return Object.keys(meals).reduce((sum, mealType) => sum + getMealCalories(meals, mealType), 0);
}

function updateMealDisplay() {
    const meals = getMealData();
    const totalCalories = getTotalDailyCalories(meals);
    const isAr = currentLang === 'ar';
    
    // Update daily total
    const totalValueEl = document.getElementById('daily-total-value');
    if (totalValueEl) totalValueEl.textContent = totalCalories;
    
    // Update progress bar
    const progressEl = document.getElementById('goal-progress');
    if (progressEl) {
        const percent = Math.min((totalCalories / DAILY_CALORIE_GOAL) * 100, 100);
        progressEl.style.width = `${percent}%`;
    }
    
    // Update goal text
    const goalTextEl = document.getElementById('daily-goal-text');
    if (goalTextEl) {
        goalTextEl.textContent = `${totalCalories} / ${DAILY_CALORIE_GOAL} kcal ${isAr ? 'هدف' : 'goal'}`;
    }
    
    // Update meal cards
    const mealNames = { 
        breakfast: isAr ? 'الإفطار' : 'Breakfast',
        lunch: isAr ? 'الغداء' : 'Lunch',
        snack: isAr ? 'وجبة خفيفة' : 'Snack',
        dinner: isAr ? 'العشاء' : 'Dinner'
    };
    
    ['breakfast', 'lunch', 'snack', 'dinner'].forEach(mealType => {
        const mealCalories = getMealCalories(meals, mealType);
        const mealItems = meals[mealType];
        
        const calEl = document.getElementById(`meal-${mealType}-cal`);
        if (calEl) calEl.textContent = `${mealCalories} kcal`;
        
        const nameEl = document.getElementById(`meal-${mealType}-name`);
        if (nameEl) nameEl.textContent = mealNames[mealType];
        
        const itemsEl = document.getElementById(`meal-${mealType}-items`);
        if (itemsEl) {
            if (mealItems.length > 0) {
                itemsEl.innerHTML = mealItems.map(item => 
                    `<div class="meal-item"><span>${item.name.substring(0, 20)}</span><span>${item.calories} kcal</span></div>`
                ).join('');
            } else {
                itemsEl.innerHTML = `<span style="color: #bdc3c7; font-style: italic;">${isAr ? 'لا يوجد طعام' : 'No items yet'}</span>`;
            }
        }
        
        // Update card styling
        const cardEl = document.querySelector(`.meal-card[data-meal="${mealType}"]`);
        if (cardEl) {
            if (mealItems.length > 0) {
                cardEl.classList.add('has-items');
            } else {
                cardEl.classList.remove('has-items');
            }
        }
    });
}

function addToMeal() {
    if (!lastAnalyzedFood) {
        showToast(currentLang === 'ar' ? 'لا يوجد طعام للإضافة' : 'No food to add', 'error');
        return;
    }
    
    const meals = getMealData();
    meals[selectedMealType].push({
        name: lastAnalyzedFood.name,
        calories: lastAnalyzedFood.calories,
        timestamp: lastAnalyzedFood.timestamp
    });
    
    saveMealData(meals);
    updateMealDisplay();
    
    const mealNames = {
        breakfast: currentLang === 'ar' ? 'الإفطار' : 'Breakfast',
        lunch: currentLang === 'ar' ? 'الغداء' : 'Lunch',
        snack: currentLang === 'ar' ? 'الوجبة الخفيفة' : 'Snack',
        dinner: currentLang === 'ar' ? 'العشاء' : 'Dinner'
    };
    
    showToast(
        currentLang === 'ar' 
            ? `تمت إضافة ${lastAnalyzedFood.calories} سعرة إلى ${mealNames[selectedMealType]}` 
            : `Added ${lastAnalyzedFood.calories} kcal to ${mealNames[selectedMealType]}`,
        'success'
    );
    
    // Reset state
    lastAnalyzedFood = null;
    const addToMealBtn = document.getElementById('add-to-meal-btn');
    if (addToMealBtn) addToMealBtn.style.display = 'none';
    
    // Retake photo for next scan
    retakePhoto();
}

function resetDailyMeals() {
    if (confirm(currentLang === 'ar' ? 'هل تريد مسح جميع الوجبات اليوم؟' : 'Reset all meals for today?')) {
        localStorage.setItem('madinti_meals', JSON.stringify({
            breakfast: [],
            lunch: [],
            snack: [],
            dinner: []
        }));
        updateMealDisplay();
        showToast(currentLang === 'ar' ? 'تم مسح الوجبات' : 'Meals reset', 'success');
    }
}

// ============ Meal Alarm System with Cross-Device Sync ============
let currentAlarmMeal = null;
let alarmCheckInterval = null;
let alarmAudio = null;
let cachedAlarms = null;

const mealNames = {
    en: { breakfast: 'Breakfast', lunch: 'Lunch', snack: 'Snack', dinner: 'Dinner' },
    ar: { breakfast: 'الإفطار', lunch: 'الغداء', snack: 'وجبة خفيفة', dinner: 'العشاء' }
};

function getSyncCode() {
    return localStorage.getItem('madinti_sync_code') || '';
}

function setSyncCode(code) {
    localStorage.setItem('madinti_sync_code', code);
    updateSyncCodeDisplay();
}

function updateSyncCodeDisplay() {
    const syncCode = getSyncCode();
    const display = document.getElementById('sync-code-display');
    const info = document.querySelector('.sync-code-info');
    const lang = currentLang || 'en';
    
    if (display) {
        if (syncCode) {
            display.textContent = lang === 'ar' ? `متزامن: ${syncCode}` : `Synced: ${syncCode}`;
            info?.classList.add('synced');
        } else {
            display.textContent = lang === 'ar' ? 'تعيين رمز المزامنة' : 'Set Sync Code';
            info?.classList.remove('synced');
        }
    }
}

function openSyncCodeModal() {
    const modal = document.getElementById('sync-code-modal');
    const input = document.getElementById('sync-code-input');
    const lang = currentLang || 'en';
    
    // Update text based on language
    const title = document.getElementById('sync-modal-title');
    const desc = document.getElementById('sync-code-description');
    const saveText = document.getElementById('save-sync-text');
    
    if (lang === 'ar') {
        title.textContent = 'مزامنة المنبهات';
        desc.textContent = 'أدخل رمز مزامنة لمزامنة منبهات الوجبات عبر جميع أجهزتك. استخدم نفس الرمز على جميع الأجهزة.';
        saveText.textContent = 'حفظ ومزامنة';
        input.placeholder = 'أدخل رمز المزامنة (4+ أحرف)';
    } else {
        title.textContent = 'Sync Alarms';
        desc.textContent = 'Enter a sync code to sync your meal alarms across all your devices. Use the same code on all devices.';
        saveText.textContent = 'Save & Sync';
        input.placeholder = 'Enter sync code (4+ characters)';
    }
    
    input.value = getSyncCode();
    modal.style.display = 'flex';
}

function closeSyncCodeModal() {
    document.getElementById('sync-code-modal').style.display = 'none';
}

async function saveSyncCode() {
    const input = document.getElementById('sync-code-input');
    const code = input.value.trim();
    const lang = currentLang || 'en';
    
    if (code.length < 4) {
        showToast(lang === 'ar' ? 'الرمز يجب أن يكون 4 أحرف على الأقل' : 'Code must be at least 4 characters', 'error');
        return;
    }
    
    setSyncCode(code);
    closeSyncCodeModal();
    
    // Fetch alarms from server
    await fetchAlarmsFromServer();
    
    showToast(lang === 'ar' ? 'تم تعيين رمز المزامنة' : 'Sync code set successfully', 'success');
}

async function fetchAlarmsFromServer() {
    const syncCode = getSyncCode();
    if (!syncCode) return;
    
    try {
        const response = await fetch(`/api/meal-alarms?sync_code=${encodeURIComponent(syncCode)}`);
        const data = await response.json();
        
        if (data.success) {
            cachedAlarms = data.alarms;
            localStorage.setItem('madinti_meal_alarms', JSON.stringify(data.alarms));
            updateAlarmIcons();
        }
    } catch (e) {
        console.log('Failed to fetch alarms from server');
    }
}

async function saveAlarmToServer(mealType, time, enabled) {
    const syncCode = getSyncCode();
    if (!syncCode) return;
    
    try {
        await fetch('/api/meal-alarms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sync_code: syncCode,
                meal_type: mealType,
                time: time,
                enabled: enabled
            })
        });
    } catch (e) {
        console.log('Failed to save alarm to server');
    }
}

async function markAlarmTriggeredOnServer(mealType) {
    const syncCode = getSyncCode();
    if (!syncCode) return;
    
    const today = new Date().toDateString();
    try {
        await fetch('/api/meal-alarms/trigger', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sync_code: syncCode,
                meal_type: mealType,
                date: today
            })
        });
    } catch (e) {
        console.log('Failed to mark alarm triggered on server');
    }
}

function getMealAlarms() {
    if (cachedAlarms) return cachedAlarms;
    
    const stored = localStorage.getItem('madinti_meal_alarms');
    return stored ? JSON.parse(stored) : {
        breakfast: { time: '08:00', enabled: false },
        lunch: { time: '13:00', enabled: false },
        snack: { time: '16:00', enabled: false },
        dinner: { time: '19:00', enabled: false }
    };
}

function saveMealAlarms(alarms) {
    cachedAlarms = alarms;
    localStorage.setItem('madinti_meal_alarms', JSON.stringify(alarms));
    updateAlarmIcons();
}

function updateAlarmIcons() {
    const alarms = getMealAlarms();
    ['breakfast', 'lunch', 'snack', 'dinner'].forEach(meal => {
        const icon = document.getElementById(`alarm-icon-${meal}`);
        const btn = icon?.parentElement;
        if (btn) {
            if (alarms[meal].enabled) {
                btn.classList.add('active');
                icon.className = 'fas fa-bell';
            } else {
                btn.classList.remove('active');
                icon.className = 'fas fa-bell';
            }
        }
    });
}

function openMealAlarmModal(meal) {
    currentAlarmMeal = meal;
    const alarms = getMealAlarms();
    const mealAlarm = alarms[meal];
    
    const modal = document.getElementById('meal-alarm-modal');
    const timeInput = document.getElementById('alarm-time-input');
    const enabledToggle = document.getElementById('alarm-enabled-toggle');
    const modalTitle = document.getElementById('alarm-modal-title');
    
    const lang = currentLang || 'en';
    const mealName = mealNames[lang][meal] || meal;
    modalTitle.textContent = lang === 'ar' ? `منبه ${mealName}` : `${mealName} Alarm`;
    
    timeInput.value = mealAlarm.time;
    enabledToggle.checked = mealAlarm.enabled;
    
    modal.style.display = 'flex';
    
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

function closeMealAlarmModal() {
    document.getElementById('meal-alarm-modal').style.display = 'none';
    currentAlarmMeal = null;
}

async function saveMealAlarm() {
    if (!currentAlarmMeal) return;
    
    const timeInput = document.getElementById('alarm-time-input');
    const enabledToggle = document.getElementById('alarm-enabled-toggle');
    
    const alarms = getMealAlarms();
    alarms[currentAlarmMeal] = {
        time: timeInput.value,
        enabled: enabledToggle.checked
    };
    
    saveMealAlarms(alarms);
    
    // Save to server for cross-device sync
    await saveAlarmToServer(currentAlarmMeal, timeInput.value, enabledToggle.checked);
    
    closeMealAlarmModal();
    
    const lang = currentLang || 'en';
    const mealName = mealNames[lang][currentAlarmMeal];
    if (enabledToggle.checked) {
        showToast(lang === 'ar' ? `تم ضبط منبه ${mealName} على ${timeInput.value}` : `${mealName} alarm set for ${timeInput.value}`, 'success');
    } else {
        showToast(lang === 'ar' ? `تم إيقاف منبه ${mealName}` : `${mealName} alarm disabled`, 'info');
    }
}

function checkMealAlarms() {
    const alarms = getMealAlarms();
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // HH:MM format
    const today = now.toDateString();
    
    for (const [meal, alarm] of Object.entries(alarms)) {
        if (alarm.enabled && alarm.time === currentTime) {
            // Check if we already triggered this alarm today (locally or on server)
            const lastTrigger = localStorage.getItem(`alarm_triggered_${meal}`);
            const serverTrigger = alarm.last_triggered_date;
            
            if (lastTrigger !== today && serverTrigger !== today) {
                triggerMealAlarm(meal);
                localStorage.setItem(`alarm_triggered_${meal}`, today);
                // Also mark on server for cross-device sync
                markAlarmTriggeredOnServer(meal);
            }
        }
    }
}

function triggerMealAlarm(meal) {
    const lang = currentLang || 'en';
    const mealName = mealNames[lang][meal];
    
    // Show in-app notification
    const notification = document.getElementById('alarm-notification');
    const title = document.getElementById('alarm-notification-title');
    const msg = document.getElementById('alarm-notification-msg');
    
    title.textContent = lang === 'ar' ? `حان وقت ${mealName}!` : `Time for ${mealName}!`;
    msg.textContent = lang === 'ar' ? 'لا تنسَ تناول وجبة صحية!' : "Don't forget to eat healthy!";
    
    notification.style.display = 'flex';
    
    // Play alarm sound
    playAlarmSound();
    
    // Show browser notification if permitted
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(`Madinti - ${mealName}`, {
            body: lang === 'ar' ? 'حان وقت الوجبة!' : 'Time for your meal!',
            icon: '/favicon.ico',
            tag: `meal-alarm-${meal}`
        });
    }
}

function playAlarmSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;
        
        oscillator.start();
        
        // Beep pattern: on-off-on-off-on
        setTimeout(() => { gainNode.gain.value = 0; }, 200);
        setTimeout(() => { gainNode.gain.value = 0.3; }, 400);
        setTimeout(() => { gainNode.gain.value = 0; }, 600);
        setTimeout(() => { gainNode.gain.value = 0.3; }, 800);
        setTimeout(() => { 
            oscillator.stop();
            audioContext.close();
        }, 1000);
    } catch (e) {
        console.log('Audio not supported');
    }
}

function dismissAlarmNotification() {
    document.getElementById('alarm-notification').style.display = 'none';
}

async function initMealAlarms() {
    updateSyncCodeDisplay();
    
    // Fetch alarms from server if sync code is set
    await fetchAlarmsFromServer();
    
    updateAlarmIcons();
    
    // Clear old alarm triggers at midnight
    const lastReset = localStorage.getItem('alarm_reset_date');
    const today = new Date().toDateString();
    if (lastReset !== today) {
        ['breakfast', 'lunch', 'snack', 'dinner'].forEach(meal => {
            localStorage.removeItem(`alarm_triggered_${meal}`);
        });
        localStorage.setItem('alarm_reset_date', today);
    }
    
    // Check alarms every 30 seconds
    if (alarmCheckInterval) clearInterval(alarmCheckInterval);
    alarmCheckInterval = setInterval(checkMealAlarms, 30000);
    
    // Also check immediately
    checkMealAlarms();
    
    // Periodically sync with server (every 5 minutes)
    setInterval(fetchAlarmsFromServer, 300000);
}

// Initialize alarms when page loads
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initMealAlarms, 1000);
});

function setupMealTypeSelector() {
    const buttons = document.querySelectorAll('.meal-type-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            buttons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMealType = this.dataset.meal;
        });
    });
    
    // Also allow clicking meal cards to select meal type
    const cards = document.querySelectorAll('.meal-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const mealType = this.dataset.meal;
            selectedMealType = mealType;
            buttons.forEach(b => b.classList.remove('active'));
            const targetBtn = document.querySelector(`.meal-type-btn[data-meal="${mealType}"]`);
            if (targetBtn) targetBtn.classList.add('active');
        });
    });
}

function applyMealTrackerTranslations() {
    const isAr = currentLang === 'ar';
    
    const title = document.getElementById('food-camera-title');
    if (title) title.textContent = isAr ? 'ماسح سعرات الوجبات' : 'Meal Calorie Scanner';
    
    const desc = document.getElementById('food-camera-desc');
    if (desc) desc.textContent = isAr ? 'التقط صورة لوجبتك وسيقوم الذكاء الاصطناعي بتحليل السعرات الحرارية والمعلومات الغذائية.' : 'Take a photo of your meal and our AI will analyze the calories and nutritional information.';
    
    const dailyLabel = document.getElementById('daily-total-label');
    if (dailyLabel) dailyLabel.textContent = isAr ? 'إجمالي اليوم' : "Today's Total";
    
    const selectLabel = document.getElementById('select-meal-label');
    if (selectLabel) selectLabel.textContent = isAr ? 'اختر نوع الوجبة:' : 'Select meal type:';
    
    const btnBreakfast = document.querySelector('#btn-breakfast span');
    if (btnBreakfast) btnBreakfast.textContent = isAr ? 'الإفطار' : 'Breakfast';
    
    const btnLunch = document.querySelector('#btn-lunch span');
    if (btnLunch) btnLunch.textContent = isAr ? 'الغداء' : 'Lunch';
    
    const btnSnack = document.querySelector('#btn-snack span');
    if (btnSnack) btnSnack.textContent = isAr ? 'وجبة خفيفة' : 'Snack';
    
    const btnDinner = document.querySelector('#btn-dinner span');
    if (btnDinner) btnDinner.textContent = isAr ? 'العشاء' : 'Dinner';
    
    const addToMealText = document.getElementById('add-to-meal-text');
    if (addToMealText) addToMealText.textContent = isAr ? 'إضافة للوجبة' : 'Add to Meal';
    
    const resetText = document.getElementById('reset-meals-text');
    if (resetText) resetText.textContent = isAr ? 'إعادة تعيين وجبات اليوم' : "Reset Today's Meals";
    
    const captureText = document.getElementById('capture-text');
    if (captureText) captureText.textContent = isAr ? 'التقط صورة' : 'Take Photo';
    
    const retakeText = document.getElementById('retake-text');
    if (retakeText) retakeText.textContent = isAr ? 'إعادة الالتقاط' : 'Retake';
    
    const analyzeText = document.getElementById('analyze-text');
    if (analyzeText) analyzeText.textContent = isAr ? 'تحليل الطعام' : 'Analyze Food';
    
    const resultsTitle = document.getElementById('results-title');
    if (resultsTitle) resultsTitle.textContent = isAr ? 'التحليل الغذائي' : 'Nutritional Analysis';
    
    updateMealDisplay();
}

function navigateToFoodCamera() {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('food-camera-section').classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-page="food-camera"]').classList.add('active');
    
    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) bottomNav.style.display = 'flex';
    
    startCamera();
    setupMealTypeSelector();
    updateMealDisplay();
    applyFoodCameraTranslations();
}