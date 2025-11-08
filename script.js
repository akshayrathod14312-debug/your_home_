// Sample data storage
let properties = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        city: "New York",
        type: "apartment",
        rent: 2500,
        bedrooms: 2,
        bathrooms: 2,
        address: "123 Broadway, New York, NY 10001",
        description: "Beautiful modern apartment in the heart of downtown with amazing city views. Recently renovated with high-end appliances.",
        phone: "+1-234-567-8900",
        email: "contact@example.com",
        images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400", "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400"]
    },
    {
        id: 2,
        title: "Cozy Family House",
        city: "Los Angeles",
        type: "house",
        rent: 3200,
        bedrooms: 3,
        bathrooms: 2.5,
        address: "456 Oak Street, Los Angeles, CA 90210",
        description: "Spacious family home with a large backyard, perfect for families with children. Close to schools and parks.",
        phone: "(555) 123-4567",
        email: "landlord@family.com",
        images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400", "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=400"]
    },
    {
        id: 3,
        title: "Luxury Studio",
        city: "San Francisco",
        type: "studio",
        rent: 2800,
        bedrooms: 0,
        bathrooms: 1,
        address: "789 Market Street, San Francisco, CA 94102",
        description: "High-end studio apartment with premium amenities and stunning bay views. Perfect for young professionals.",
        phone: "+1-555-999-0000",
        email: "landlord@premium.com",
        images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400"]
    },
    {
        id: 4,
        title: "Spacious Condo",
        city: "Chicago",
        type: "condo",
        rent: 1800,
        bedrooms: 2,
        bathrooms: 2,
        address: "321 Lake Shore Drive, Chicago, IL 60611",
        description: "Beautiful lakefront condo with modern finishes and building amenities including gym and rooftop deck.",
        phone: "(555) 987-6543",
        email: "condo@lakefront.com",
        images: ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400", "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400"]
    },
    {
        id: 5,
        title: "Boys Hostel Near University",
        city: "Delhi",
        type: "hostel",
        rent: 8000,
        bedrooms: 0,
        bathrooms: 1,
        address: "25 University Road, Delhi 110007",
        description: "Clean and safe boys hostel with all meals included. Wi-Fi, laundry, and 24/7 security available.",
        phone: "(011) 123-4567",
        email: "boys.hostel@university.com",
        gender: "boys",
        images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400"]
    },
    {
        id: 6,
        title: "Girls PG in Safe Area",
        city: "Mumbai",
        type: "pg",
        rent: 12000,
        bedrooms: 1,
        bathrooms: 1,
        address: "15 Andheri West, Mumbai 400058",
        description: "Well-maintained girls PG with home-cooked meals, AC rooms, and excellent security. Very close to metro station.",
        phone: "(022) 987-6543",
        email: "girls.pg@andheri.com",
        gender: "girls",
        images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400"]
    }
];

// Store uploaded images temporarily
let uploadedImages = [];

// Payment state
let paymentCompleted = false;
let paymentsClient = null;

// Authentication state
let isLoggedIn = false;
let currentUser = null;

// Language state
let currentLanguage = 'en';

// Translation dictionary
const translations = {
    en: {
        app_name: "HomeRent",
        login: "Login",
        logout: "Logout",
        welcome: "Welcome",
        find_homes: "Find Homes",
        list_property: "List Property",
        about: "About",
        download_app: "Download App",
        login_required_title: "Login Required",
        login_required_message: "Please login to access HomeRent features and search for properties.",
        login_now: "Login Now",
        choose_login_method: "Choose Login Method",
        login_with_google: "Login with Google",
        login_with_facebook: "Login with Facebook",
        login_with_github: "Login with GitHub",
        login_with_replit: "Login with Replit",
        hero_title: "Find Your Perfect Rental Home",
        hero_subtitle: "Discover amazing rental properties in your desired city"
    },
    hi: {
        app_name: "होमरेंट",
        login: "लॉगिन",
        logout: "लॉगआउट",
        welcome: "स्वागत है",
        find_homes: "घर खोजें",
        list_property: "संपत्ति सूचीबद्ध करें",
        about: "के बारे में",
        download_app: "ऐप डाउनलोड करें",
        login_required_title: "लॉगिन आवश्यक",
        login_required_message: "होमरेंट सुविधाओं का उपयोग करने और संपत्तियों की खोज के लिए कृपया लॉगिन करें।",
        login_now: "अभी लॉगिन करें",
        choose_login_method: "लॉगिन विधि चुनें",
        login_with_google: "Google के साथ लॉगिन करें",
        login_with_facebook: "Facebook के साथ लॉगिन करें",
        login_with_github: "GitHub के साथ लॉगिन करें",
        login_with_replit: "Replit के साथ लॉगिन करें",
        hero_title: "अपना आदर्श किराये का घर खोजें",
        hero_subtitle: "अपने वांछित शहर में अद्भुत किराये की संपत्तियां खोजें"
    },
    bn: {
        app_name: "হোমরেন্ট",
        login: "লগইন",
        logout: "লগআউট",
        welcome: "স্বাগতম",
        find_homes: "বাড়ি খুঁজুন",
        list_property: "সম্পত্তি তালিকাভুক্ত করুন",
        about: "সম্পর্কে",
        download_app: "অ্যাপ ডাউনলোড করুন",
        login_required_title: "লগইন প্রয়োজন",
        login_required_message: "হোমরেন্ট বৈশিষ্ট্য এবং সম্পত্তি অনুসন্ধান অ্যাক্সেস করতে লগইন করুন।",
        login_now: "এখনই লগইন করুন",
        choose_login_method: "লগইন পদ্ধতি বেছে নিন",
        login_with_google: "Google দিয়ে লগইন করুন",
        login_with_facebook: "Facebook দিয়ে লগইন করুন",
        login_with_github: "GitHub দিয়ে লগইন করুন",
        login_with_replit: "Replit দিয়ে লগইন করুন",
        hero_title: "আপনার নিখুঁত ভাড়ার বাড়ি খুঁজুন",
        hero_subtitle: "আপনার পছন্দের শহরে অসাধারণ ভাড়ার সম্পত্তি আবিষ্কার করুন"
    },
    te: {
        app_name: "హోమ్రెంట్",
        login: "లాగిన్",
        logout: "లాగ్అవుట్",
        welcome: "స్వాగతం",
        find_homes: "ఇళ్లను కనుగొనండి",
        list_property: "ఆస్తిని జాబితా చేయండి",
        about: "గురించి",
        download_app: "యాప్ డౌన్లోడ్ చేయండి",
        login_required_title: "లాగిన్ అవసరం",
        login_required_message: "హోమ్రెంట్ ఫీచర్లను యాక్సెస్ చేయడానికి మరియు ప్రాపర్టీలను వెతకడానికి దయచేసి లాగిన్ చేయండి।",
        login_now: "ఇప్పుడే లాగిన్ చేయండి",
        choose_login_method: "లాగిన్ పద్ధతిని ఎంచుకోండి",
        login_with_google: "Google తో లాగిన్ చేయండి",
        login_with_facebook: "Facebook తో లాగిన్ చేయండి",
        login_with_github: "GitHub తో లాగిన్ చేయండి",
        login_with_replit: "Replit తో లాగిన్ చేయండి",
        hero_title: "మీ పర్ఫెక్ట్ రెంటల్ హోమ్ కనుగొనండి",
        hero_subtitle: "మీ కోరుకున్న నగరంలో అద్భుతమైన రెంటల్ ప్రాపర్టీలను కనుగొనండి"
    },
    mr: {
        app_name: "होमरेंट",
        login: "लॉगिन",
        logout: "लॉगआउट",
        welcome: "स्वागत",
        find_homes: "घरे शोधा",
        list_property: "मालमत्ता यादी करा",
        about: "बद्दल",
        download_app: "अॅप डाउनलोड करा",
        login_required_title: "लॉगिन आवश्यक",
        login_required_message: "होमरेंट वैशिष्ट्ये आणि मालमत्ता शोधण्यासाठी कृपया लॉगिन करा।",
        login_now: "आता लॉगिन करा",
        choose_login_method: "लॉगिन पद्धत निवडा",
        login_with_google: "Google सह लॉगिन करा",
        login_with_facebook: "Facebook सह लॉगिन करा",
        login_with_github: "GitHub सह लॉगिन करा",
        login_with_replit: "Replit सह लॉगिन करा",
        hero_title: "तुमचे परफेक्ट रेंटल घर शोधा",
        hero_subtitle: "तुमच्या इच्छित शहरात अद्भुत भाड्याच्या मालमत्ता शोधा"
    },
    ta: {
        app_name: "ஹோம்ரென்ட்",
        login: "உள்நுழை",
        logout: "வெளியேறு",
        welcome: "வரவேற்கிறோம்",
        find_homes: "வீடுகளைக் கண்டறியவும்",
        list_property: "சொத்து பட்டியல்",
        about: "பற்றி",
        download_app: "பயன்பாட்டை பதிவிறக்கவும்",
        login_required_title: "உள்நுழைவு தேவை",
        login_required_message: "ஹோம்ரென்ட் அம்சங்களை அணுக மற்றும் சொத்துக்களைத் தேட உள்நுழையவும்.",
        login_now: "இப்போது உள்நுழையவும்",
        choose_login_method: "உள்நுழைவு முறையைத் தேர்ந்தெடுக்கவும்",
        login_with_google: "Google உடன் உள்நுழையவும்",
        login_with_facebook: "Facebook உடன் உள்நுழையவும்",
        login_with_github: "GitHub உடன் உள்நுழையவும்",
        login_with_replit: "Replit உடன் உள்நுழையவும்",
        hero_title: "உங்கள் சரியான வாடகை வீட்டைக் கண்டறியவும்",
        hero_subtitle: "உங்கள் விரும்பிய நகரத்தில் அற்புதமான வாடகை சொத்துக்களைக் கண்டறியவும்"
    },
    gu: {
        app_name: "હોમરેન્ટ",
        login: "લોગિન",
        logout: "લોગઆઉટ",
        welcome: "સ્વાગત",
        find_homes: "ઘરો શોધો",
        list_property: "સંપત્તિ યાદી",
        about: "વિશે",
        download_app: "એપ ડાઉનલોડ કરો",
        login_required_title: "લોગિન જરૂરી",
        login_required_message: "હોમરેન્ટ સુવિધાઓ અને મિલકતો શોધવા માટે લોગિન કરો.",
        login_now: "હવે લોગિન કરો",
        choose_login_method: "લોગિન પદ્ધતિ પસંદ કરો",
        login_with_google: "Google સાથે લોગિન કરો",
        login_with_facebook: "Facebook સાથે લોગિન કરો",
        login_with_github: "GitHub સાથે લોગિન કરો",
        login_with_replit: "Replit સાથે લોગિન કરો",
        hero_title: "તમારું સંપૂર્ણ ભાડાનું ઘર શોધો",
        hero_subtitle: "તમારા ઇચ્છિત શહેરમાં અદભૂત ભાડાની મિલકતો શોધો"
    },
    kn: {
        app_name: "ಹೋಮ್‌ರೆಂಟ್",
        login: "ಲಾಗಿನ್",
        logout: "ಲಾಗೌಟ್",
        welcome: "ಸ್ವಾಗತ",
        find_homes: "ಮನೆಗಳನ್ನು ಹುಡುಕಿ",
        list_property: "ಆಸ್ತಿ ಪಟ್ಟಿ",
        about: "ಬಗ್ಗೆ",
        download_app: "ಅಪ್ಲಿಕೇಶನ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
        login_required_title: "ಲಾಗಿನ್ ಅಗತ್ಯ",
        login_required_message: "ಹೋಮ್‌ರೆಂಟ್ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಪ್ರವೇಶಿಸಲು ಮತ್ತು ಆಸ್ತಿಗಳನ್ನು ಹುಡುಕಲು ಲಾಗಿನ್ ಮಾಡಿ.",
        login_now: "ಈಗ ಲಾಗಿನ್ ಮಾಡಿ",
        choose_login_method: "ಲಾಗಿನ್ ವಿಧಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        login_with_google: "Google ನೊಂದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
        login_with_facebook: "Facebook ನೊಂದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
        login_with_github: "GitHub ನೊಂದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
        login_with_replit: "Replit ನೊಂದಿಗೆ ಲಾಗಿನ್ ಮಾಡಿ",
        hero_title: "ನಿಮ್ಮ ಪರಿಪೂರ್ಣ ಬಾಡಿಗೆ ಮನೆಯನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ",
        hero_subtitle: "ನಿಮ್ಮ ಅಪೇಕ್ಷಿತ ನಗರದಲ್ಲಿ ಅದ್ಭುತ ಬಾಡಿಗೆ ಆಸ್ತಿಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ"
    },
    ml: {
        app_name: "ഹോംറെന്റ്",
        login: "ലോഗിൻ",
        logout: "ലോഗൗട്ട്",
        welcome: "സ്വാഗതം",
        find_homes: "വീടുകൾ കണ്ടെത്തുക",
        list_property: "സ്വത്ത് പട്ടിക",
        about: "സംബന്ധിച്ച്",
        download_app: "ആപ്പ് ഡൗൺലോഡ് ചെയ്യുക",
        login_required_title: "ലോഗിൻ ആവശ്യം",
        login_required_message: "ഹോംറെന്റ് സവിശേഷതകൾ ആക്സസ് ചെയ്യാനും പ്രോപ്പർട്ടികൾ തിരയാനും ലോഗിൻ ചെയ്യുക.",
        login_now: "ഇപ്പോൾ ലോഗിൻ ചെയ്യുക",
        choose_login_method: "ലോഗിൻ രീതി തിരഞ്ഞെടുക്കുക",
        login_with_google: "Google ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക",
        login_with_facebook: "Facebook ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക",
        login_with_github: "GitHub ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക",
        login_with_replit: "Replit ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക",
        hero_title: "നിങ്ങളുടെ തികഞ്ഞ വാടകയ്ക്ക് വീട് കണ്ടെത്തുക",
        hero_subtitle: "നിങ്ങളുടെ ആഗ്രഹിക്കുന്ന നഗരത്തിൽ അതിശയകരമായ വാടക പ്രോപ്പർട്ടികൾ കണ്ടെത്തുക"
    },
    pa: {
        app_name: "ਹੋਮਰੈਂਟ",
        login: "ਲਾਗਇਨ",
        logout: "ਲਾਗਆਉਟ",
        welcome: "ਸਵਾਗਤ",
        find_homes: "ਘਰ ਲੱਭੋ",
        list_property: "ਸੰਪਤੀ ਸੂਚੀ",
        about: "ਬਾਰੇ",
        download_app: "ਐਪ ਡਾਊਨਲੋਡ ਕਰੋ",
        login_required_title: "ਲਾਗਇਨ ਦੀ ਲੋੜ",
        login_required_message: "ਹੋਮਰੈਂਟ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਤਕ ਪਹੁੰਚ ਅਤੇ ਜਾਇਦਾਦਾਂ ਦੀ ਖੋਜ ਕਰਨ ਲਈ ਲਾਗਇਨ ਕਰੋ।",
        login_now: "ਹੁਣ ਲਾਗਇਨ ਕਰੋ",
        choose_login_method: "ਲਾਗਇਨ ਵਿਧੀ ਚੁਣੋ",
        login_with_google: "Google ਨਾਲ ਲਾਗਇਨ ਕਰੋ",
        login_with_facebook: "Facebook ਨਾਲ ਲਾਗਇਨ ਕਰੋ",
        login_with_github: "GitHub ਨਾਲ ਲਾਗਇਨ ਕਰੋ",
        login_with_replit: "Replit ਨਾਲ ਲਾਗਇਨ ਕਰੋ",
        hero_title: "ਆਪਣਾ ਸੰਪੂਰਨ ਕਿਰਾਏ ਦਾ ਘਰ ਲੱਭੋ",
        hero_subtitle: "ਆਪਣੇ ਮਨਚਾਹੇ ਸ਼ਹਿਰ ਵਿੱਚ ਸ਼ਾਨਦਾਰ ਕਿਰਾਏ ਦੀਆਂ ਜਾਇਦਾਦਾਂ ਲੱਭੋ"
    },
    or: {
        app_name: "ହୋମରେଣ୍ଟ",
        login: "ଲଗଇନ",
        logout: "ଲଗଆଉଟ",
        welcome: "ସ୍ୱାଗତ",
        find_homes: "ଘର ଖୋଜନ୍ତୁ",
        list_property: "ସମ୍ପତ୍ତି ତାଲିକା",
        about: "ବିଷୟରେ",
        download_app: "ଆପ ଡାଉନଲୋଡ କରନ୍ତୁ",
        login_required_title: "ଲଗଇନ ଆବଶ୍ୟକ",
        login_required_message: "ହୋମରେଣ୍ଟ ବୈଶିଷ୍ଟ୍ୟ ଏବଂ ସମ୍ପତ୍ତି ଖୋଜିବା ପାଇଁ ଲଗଇନ କରନ୍ତୁ।",
        login_now: "ବର୍ତ୍ତମାନ ଲଗଇନ କରନ୍ତୁ",
        choose_login_method: "ଲଗଇନ ପଦ୍ଧତି ବାଛନ୍ତୁ",
        login_with_google: "Google ସହିତ ଲଗଇନ କରନ୍ତୁ",
        login_with_facebook: "Facebook ସହିତ ଲଗଇନ କରନ୍ତୁ",
        login_with_github: "GitHub ସହିତ ଲଗଇନ କରନ୍ତୁ",
        login_with_replit: "Replit ସହିତ ଲଗଇନ କରନ୍ତୁ",
        hero_title: "ଆପଣଙ୍କର ସଂପୂର୍ଣ୍ଣ ଭଡା ଘର ଖୋଜନ୍ତୁ",
        hero_subtitle: "ଆପଣଙ୍କର ଇଚ୍ଛିତ ସହରରେ ଅସାଧାରଣ ଭଡା ସମ୍ପତ୍ତି ଆବିଷ୍କାର କରନ୍ତୁ"
    },
    as: {
        app_name: "হোমৰেণ্ট",
        login: "লগইন",
        logout: "লগআউট",
        welcome: "স্বাগতম",
        find_homes: "ঘৰ বিচাৰক",
        list_property: "সম্পত্তি তালিকা",
        about: "বিষয়ে",
        download_app: "এপ ডাউনলোড কৰক",
        login_required_title: "লগইন প্ৰয়োজন",
        login_required_message: "হোমৰেণ্ট সুবিধা আৰু সম্পত্তি অনুসন্ধান কৰিবলৈ লগইন কৰক।",
        login_now: "এতিয়াই লগইন কৰক",
        choose_login_method: "লগইন পদ্ধতি বাছনি কৰক",
        login_with_google: "Google ৰ সৈতে লগইন কৰক",
        login_with_facebook: "Facebook ৰ সৈতে লগইন কৰক",
        login_with_github: "GitHub ৰ সৈতে লগইন কৰক",
        login_with_replit: "Replit ৰ সৈতে লগইন কৰক",
        hero_title: "আপোনাৰ নিখুঁত ভাড়া ঘৰ বিচাৰক",
        hero_subtitle: "আপোনাৰ কাংক্ষিত চহৰত আচৰিত ভাড়া সম্পত্তি আৱিষ্কাৰ কৰক"
    }
};

// Language Functions
function toggleLanguageMenu() {
    const menu = document.getElementById('languageMenu');
    menu.classList.toggle('show');
}

function changeLanguage(langCode) {
    currentLanguage = langCode;
    localStorage.setItem('selectedLanguage', langCode);
    
    // Update current language display
    const langMap = { 
        en: 'EN', hi: 'हि', bn: 'বা', te: 'తె', mr: 'मर', 
        ta: 'த', gu: 'ગુ', kn: 'ಕ', ml: 'മ', pa: 'ਪ', 
        or: 'ଓ', as: 'অ'
    };
    document.getElementById('currentLang').textContent = langMap[langCode];
    
    // Apply translations
    applyTranslations();
    
    // Hide language menu
    document.getElementById('languageMenu').classList.remove('show');
    
    showNotification('Language changed successfully!', 'success');
}

function applyTranslations() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
}

// Authentication Functions
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function loginWithProvider(provider) {
    // Simulate login process
    showNotification('Logging in with ' + provider + '...', 'info');
    
    setTimeout(() => {
        // Simulate successful login
        const userData = {
            name: 'John Doe',
            email: 'john@example.com',
            provider: provider,
            id: Math.random().toString(36).substr(2, 9)
        };
        
        handleSuccessfulLogin(userData);
        closeLoginModal();
    }, 2000);
}

function handleSuccessfulLogin(userData) {
    isLoggedIn = true;
    currentUser = userData;
    
    // Store user data
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userData', JSON.stringify(userData));
    
    // Update UI
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('userSection').style.display = 'flex';
    document.getElementById('userName').textContent = userData.name;
    
    // Show search section instead of login required
    showSection('search');
    
    showNotification('Login successful! Welcome to HomeRent.', 'success');
}

function logout() {
    isLoggedIn = false;
    currentUser = null;
    
    // Clear stored data
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');
    
    // Update UI
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('userSection').style.display = 'none';
    
    // Show login required section
    showSection('login-required');
    
    showNotification('Logged out successfully!', 'info');
}

function checkAuthOnPageLoad() {
    const storedLogin = localStorage.getItem('isLoggedIn');
    const storedUserData = localStorage.getItem('userData');
    
    if (storedLogin === 'true' && storedUserData) {
        const userData = JSON.parse(storedUserData);
        handleSuccessfulLogin(userData);
    }
}

// Show/hide sections (updated to check authentication)
function showSection(sectionId) {
    if (!isLoggedIn && sectionId !== 'login-required') {
        showNotification('Please login first to access this feature.', 'error');
        return;
    }
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));

    // Show selected section
    document.getElementById(sectionId).classList.add('active');
}

// Search functionality (with auth check)
function searchHomes() {
    if (!isLoggedIn) {
        showNotification('Please login to search for properties.', 'error');
        showLoginModal();
        return;
    }
    
    const city = document.getElementById('citySearch').value.toLowerCase().trim();
    const propertyType = document.getElementById('propertyType').value;
    const priceRange = document.getElementById('priceRange').value;
    const bedroomFilter = document.getElementById('bedroomFilter').value;
    const bathroomFilter = document.getElementById('bathroomFilter').value;
    const genderFilter = document.getElementById('genderFilter').value;
    const sortBy = document.getElementById('sortBy').value;

    let filteredProperties = properties.filter(property => {
        // City filter
        const cityMatch = !city || property.city.toLowerCase().includes(city);

        // Property type filter
        const typeMatch = !propertyType || property.type === propertyType;

        // Price range filter
        let priceMatch = true;
        if (priceRange) {
            switch (priceRange) {
                case 'low':
                    priceMatch = property.rent <= 15000;
                    break;
                case 'medium':
                    priceMatch = property.rent > 15000 && property.rent <= 30000;
                    break;
                case 'high':
                    priceMatch = property.rent > 30000 && property.rent <= 50000;
                    break;
                case 'luxury':
                    priceMatch = property.rent > 50000;
                    break;
            }
        }

        // Bedroom filter
        let bedroomMatch = true;
        if (bedroomFilter) {
            if (bedroomFilter === '4+') {
                bedroomMatch = property.bedrooms >= 4;
            } else {
                bedroomMatch = property.bedrooms === parseInt(bedroomFilter);
            }
        }

        // Bathroom filter
        let bathroomMatch = true;
        if (bathroomFilter) {
            bathroomMatch = property.bathrooms >= parseInt(bathroomFilter);
        }

        // Gender filter (only applies to hostels and PG)
        let genderMatch = true;
        if (genderFilter && (property.type === 'hostel' || property.type === 'pg')) {
            genderMatch = property.gender === genderFilter;
        }

        return cityMatch && typeMatch && priceMatch && bedroomMatch && bathroomMatch && genderMatch;
    });

    // Sort results
    if (sortBy) {
        switch (sortBy) {
            case 'price-low':
                filteredProperties.sort((a, b) => a.rent - b.rent);
                break;
            case 'price-high':
                filteredProperties.sort((a, b) => b.rent - a.rent);
                break;
            case 'bedrooms':
                filteredProperties.sort((a, b) => b.bedrooms - a.bedrooms);
                break;
        }
    }

    displaySearchResults(filteredProperties);
}

// Display search results
function displaySearchResults(propertiesToShow) {
    const resultsContainer = document.getElementById('searchResults');

    if (propertiesToShow.length === 0) {
        resultsContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem; grid-column: 1 / -1;">
                <i class="fas fa-home" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <h3>No properties found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }

    resultsContainer.innerHTML = propertiesToShow.map(property => `
        <div class="property-card">
            ${property.images && property.images.length > 0 ? `
                <div class="property-images">
                    <div class="property-image-container" id="imageContainer-${property.id}">
                        <img src="${property.images[0]}" alt="${property.title}" id="mainImage-${property.id}">
                        ${property.images.length > 1 ? `
                            <button class="image-navigation prev" onclick="previousImage(${property.id})">‹</button>
                            <button class="image-navigation next" onclick="nextImage(${property.id})">›</button>
                            <div class="image-counter">
                                <span id="imageCount-${property.id}">1</span>/${property.images.length}
                            </div>
                        ` : ''}
                    </div>
                </div>
            ` : ''}
            <div class="property-header">
                <div class="property-title">${property.title}</div>
                <div class="property-price">₹${property.rent.toLocaleString()}/month</div>
            </div>
            <div class="property-body">
                <div class="property-details">
                    <span><i class="fas fa-map-marker-alt"></i> ${property.city}</span>
                    <span><i class="fas fa-bed"></i> ${property.bedrooms} bed</span>
                    <span><i class="fas fa-bath"></i> ${property.bathrooms} bath</span>
                    <span><i class="fas fa-building"></i> ${capitalizeFirst(property.type)}</span>
                    ${(property.type === 'hostel' || property.type === 'pg') && property.gender ? 
                        `<span><i class="fas fa-users"></i> ${capitalizeFirst(property.gender)}</span>` : ''}
                </div>
                <div class="property-description">${property.description}</div>
                <div style="margin-bottom: 1rem; color: #666; font-size: 0.9rem;">
                    <i class="fas fa-location-dot"></i> ${property.address}
                </div>
                <div class="property-contact">
                    <button class="contact-btn" onclick="showContactModal(${property.id})">
                        <i class="fas fa-phone"></i> Contact Owner
                    </button>
                </div>
            </div>
        </div>
    `).join('');

        // Add Download App button
        const downloadAppButton = `
            <div style="text-align: center; padding: 1rem;">
                <a href="#" class="download-app-btn">Download Our App</a>
            </div>
        `;
        resultsContainer.innerHTML += downloadAppButton;
}

// Image navigation functions
function nextImage(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property || !property.images) return;

    const currentCount = parseInt(document.getElementById(`imageCount-${propertyId}`).textContent);
    const nextCount = currentCount >= property.images.length ? 1 : currentCount + 1;

    document.getElementById(`mainImage-${propertyId}`).src = property.images[nextCount - 1];
    document.getElementById(`imageCount-${propertyId}`).textContent = nextCount;
}

function previousImage(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property || !property.images) return;

    const currentCount = parseInt(document.getElementById(`imageCount-${propertyId}`).textContent);
    const prevCount = currentCount <= 1 ? property.images.length : currentCount - 1;

    document.getElementById(`mainImage-${propertyId}`).src = property.images[prevCount - 1];
    document.getElementById(`imageCount-${propertyId}`).textContent = prevCount;
}

// Handle image upload preview
function handleImageUpload(event) {
    const files = Array.from(event.target.files);
    const previewContainer = document.getElementById('imagePreview');

    uploadedImages = []; // Reset uploaded images
    previewContainer.innerHTML = '';

    files.forEach((file, index) => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                uploadedImages.push(e.target.result);

                const previewDiv = document.createElement('div');
                previewDiv.className = 'preview-image';
                previewDiv.innerHTML = `
                    <img src="${e.target.result}" alt="Preview ${index + 1}">
                    <button type="button" class="remove-image" onclick="removeImage(${index})">×</button>
                `;
                previewContainer.appendChild(previewDiv);
            };
            reader.readAsDataURL(file);
        }
    });
}

// Remove image from preview
function removeImage(index) {
    uploadedImages.splice(index, 1);
    updateImagePreview();
}

// Update image preview after removal
function updateImagePreview() {
    const previewContainer = document.getElementById('imagePreview');
    previewContainer.innerHTML = '';

    uploadedImages.forEach((imageSrc, index) => {
        const previewDiv = document.createElement('div');
        previewDiv.className = 'preview-image';
        previewDiv.innerHTML = `
            <img src="${imageSrc}" alt="Preview ${index + 1}">
            <button type="button" class="remove-image" onclick="removeImage(${index})">×</button>
        `;
        previewContainer.appendChild(previewDiv);
    });
}

// Google Pay Configuration
const baseRequest = {
    apiVersion: 2,
    apiVersionMinor: 0
};

const allowedCardNetworks = ["AMEX", "DISCOVER", "JCB", "MASTERCARD", "VISA"];
const allowedCardAuthMethods = ["PAN_ONLY", "CRYPTOGRAM_3DS"];

const tokenizationSpecification = {
    type: 'PAYMENT_GATEWAY',
    parameters: {
        'gateway': 'example',
        'gatewayMerchantId': 'exampleGatewayMerchantId'
    }
};

const baseCardPaymentMethod = {
    type: 'CARD',
    parameters: {
        allowedAuthMethods: allowedCardAuthMethods,
        allowedCardNetworks: allowedCardNetworks
    }
};

const cardPaymentMethod = Object.assign(
    {},
    baseCardPaymentMethod,
    {
        tokenizationSpecification: tokenizationSpecification
    }
);

const paymentDataRequest = Object.assign({}, baseRequest);
paymentDataRequest.allowedPaymentMethods = [cardPaymentMethod];
paymentDataRequest.transactionInfo = {
    totalPriceStatus: 'FINAL',
    totalPriceLabel: 'Total',
    totalPrice: '50.00',
    currencyCode: 'INR'
};
paymentDataRequest.merchantInfo = {
    merchantName: 'HomeRent',
    merchantId: '12345678901234567890'
};

// Initialize Google Pay
function onGooglePayLoaded() {
    if (typeof google !== 'undefined' && google.payments) {
        paymentsClient = new google.payments.api.PaymentsClient({environment: 'TEST'});

        const paymentRequest = {
            apiVersion: 2,
            apiVersionMinor: 0,
            allowedPaymentMethods: [baseCardPaymentMethod]
        };

        paymentsClient.isReadyToPay(paymentRequest)
            .then(function(response) {
                if (response.result) {
                    addGooglePayButton();
                } else {
                    console.log('Google Pay not available');
                    // Show alternative payment message
                    document.getElementById('google-pay-button').innerHTML = 
                        '<button class="simulate-payment-btn" onclick="simulatePayment()">Simulate Payment (₹50)</button>';
                }
            })
            .catch(function(err) {
                console.error('Error checking Google Pay availability:', err);
                // Fallback to simulation
                document.getElementById('google-pay-button').innerHTML = 
                    '<button class="simulate-payment-btn" onclick="simulatePayment()">Simulate Payment (₹50)</button>';
            });
    } else {
        // Fallback when Google Pay API is not available
        document.getElementById('google-pay-button').innerHTML = 
            '<button class="simulate-payment-btn" onclick="simulatePayment()">Simulate Payment (₹50)</button>';
    }
}

// Add Google Pay button
function addGooglePayButton() {
    const button = paymentsClient.createButton({
        onClick: onGooglePaymentButtonClicked,
        allowedPaymentMethods: [baseCardPaymentMethod]
    });
    document.getElementById('google-pay-button').appendChild(button);
}

// Handle Google Pay button click
function onGooglePaymentButtonClicked() {
    paymentsClient.loadPaymentData(paymentDataRequest)
        .then(function(paymentData) {
            console.log('Payment successful:', paymentData);
            handlePaymentSuccess(paymentData);
        })
        .catch(function(err) {
            console.error('Payment failed:', err);
            handlePaymentError(err);
        });
}

// Simulate payment for testing
function simulatePayment() {
    showPaymentModal();

    setTimeout(() => {
        const success = Math.random() > 0.1; // 90% success rate
        if (success) {
            handlePaymentSuccess({
                paymentMethodData: {
                    description: 'Simulated Payment',
                    info: { cardNetwork: 'VISA', cardDetails: '1234' }
                }
            });
        } else {
            handlePaymentError({ statusMessage: 'Payment simulation failed' });
        }
    }, 2000);
}

// Handle successful payment
function handlePaymentSuccess(paymentData) {
    paymentCompleted = true;
    enableSubmitButton();

    document.getElementById('paymentResult').innerHTML = 
        '<p class="payment-success"><i class="fas fa-check-circle"></i> Payment Successful!</p>';

    setTimeout(() => {
        closePaymentModal();
        showNotification('Payment completed! You can now submit your listing.', 'success');
    }, 2000);
}

// Handle payment error
function handlePaymentError(err) {
    paymentCompleted = false;

    document.getElementById('paymentResult').innerHTML = 
        '<p class="payment-error"><i class="fas fa-times-circle"></i> Payment Failed. Please try again.</p>';

    setTimeout(() => {
        closePaymentModal();
        showNotification('Payment failed. Please try again.', 'error');
    }, 2000);
}

// Enable submit button after payment
function enableSubmitButton() {
    const submitBtn = document.getElementById('submitListingBtn');
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';
}

// Show payment modal
function showPaymentModal() {
    document.getElementById('paymentModal').style.display = 'block';
    document.getElementById('paymentResult').innerHTML = 
        '<p><i class="fas fa-spinner fa-spin"></i> Processing payment...</p>';
}

// Close payment modal
function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

// Add new listing (updated with auth and payment check)
function addListing(event) {
    event.preventDefault();

    if (!isLoggedIn) {
        showNotification('Please login to list a property.', 'error');
        showLoginModal();
        return;
    }

    if (!paymentCompleted) {
        showNotification('Please complete payment before submitting your listing.', 'error');
        return;
    }

    const propertyType = document.getElementById('propertyTypeAdd').value;
    // Validate contact information
    const phone = document.getElementById('contactPhone').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    
    if (!phone && !email) {
        showNotification('Please provide at least one contact method (phone or email).', 'error');
        return;
    }

    const newProperty = {
        id: properties.length + 1,
        title: document.getElementById('propertyTitle').value,
        city: document.getElementById('propertyCity').value,
        type: propertyType,
        rent: parseInt(document.getElementById('propertyRent').value),
        bedrooms: parseInt(document.getElementById('propertyBedrooms').value),
        bathrooms: propertyType === 'hostel' ? 1 : parseFloat(document.getElementById('propertyBathrooms').value),
        address: document.getElementById('propertyAddress').value,
        description: document.getElementById('propertyDescription').value,
        phone: phone,
        email: email,
        gender: document.getElementById('genderPreference').value,
        images: [...uploadedImages] // Add uploaded images
    };

    properties.push(newProperty);

    // Show success message
    showNotification('Property listed successfully!', 'success');

    // Reset form and payment state
    document.getElementById('listingForm').reset();
    document.getElementById('imagePreview').innerHTML = '';
    uploadedImages = [];
    paymentCompleted = false;
    document.getElementById('submitListingBtn').disabled = true;

    // Switch to search section to show all properties
    showSection('search');
    displaySearchResults(properties);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#17a2b8'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Clear all filters
function clearFilters() {
    document.getElementById('citySearch').value = '';
    document.getElementById('propertyType').value = '';
    document.getElementById('priceRange').value = '';
    document.getElementById('bedroomFilter').value = '';
    document.getElementById('bathroomFilter').value = '';
    document.getElementById('genderFilter').value = '';
    document.getElementById('sortBy').value = '';

    // Show all properties
    displaySearchResults(properties);

    showNotification('Filters cleared', 'info');
}

// Toggle bathroom field based on property type
function toggleBathroomField() {
    const propertyType = document.getElementById('propertyTypeAdd').value;
    const bathroomGroup = document.getElementById('bathroomGroup');
    const bathroomInput = document.getElementById('propertyBathrooms');

    if (propertyType === 'hostel') {
        bathroomGroup.style.display = 'none';
        bathroomInput.removeAttribute('required');
        bathroomInput.value = ''; // Clear the value
    } else {
        bathroomGroup.style.display = 'block';
        bathroomInput.setAttribute('required', 'required');
    }
}

// Toggle bedroom filter based on property type in search
function toggleBedroomFilter() {
    const propertyType = document.getElementById('propertyType').value;
    const bedroomFilterGroup = document.querySelector('.filter-group:has(#bedroomFilter)');
    const bedroomFilter = document.getElementById('bedroomFilter');

    if (propertyType === 'hostel') {
        bedroomFilterGroup.style.display = 'none';
        bedroomFilter.value = ''; // Clear the filter value
    } else {
        bedroomFilterGroup.style.display = 'block';
    }
}

// Utility function to capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// City suggestions functionality
const cities = [
    "Agra", "Ahmedabad", "Ajmer", "Akola", "Aligarh", "Allahabad", "Ambattur", "Amravati", "Amritsar", "Asansol",
    "Aurangabad", "Bangalore", "Bareilly", "Belgaum", "Bhavnagar", "Bhilai Nagar", "Bhiwandi", "Bhopal", "Bhubaneswar", "Bikaner",
    "Chandigarh", "Chennai", "Coimbatore", "Cuttack", "Dehradun", "Delhi", "Dhanbad", "Durgapur", "Erode", "Faridabad",
    "Firozabad", "Gaya", "Ghaziabad", "Gorakhpur", "Gulbarga", "Guntur", "Gurgaon", "Guwahati", "Gwalior", "Howrah",
    "Hubli-Dharwad", "Hyderabad", "Indore", "Jabalpur", "Jaipur", "Jalgaon", "Jalandhar", "Jammu", "Jamnagar", "Jamshedpur",
    "Jhansi", "Jodhpur", "Kalyan-Dombivali", "Kanpur", "Kochi", "Kolhapur", "Kolkata", "Kota", "Loni", "Lucknow",
    "Ludhiana", "Madurai", "Maheshtala", "Malegaon", "Mangalore", "Meerut", "Mira-Bhayandar", "Mumbai", "Mysore", "Nagpur",
    "Nanded", "Nashik", "Navi Mumbai", "Nellore", "Noida", "Patna", "Pimpri-Chinchwad", "Pune", "Raipur", "Rajkot",
    "Ranchi", "Rourkela", "Saharanpur", "Salem", "Sangli-Miraj & Kupwad", "Siliguri", "Solapur", "Srinagar", "Surat", "Thane",
    "Thiruvananthapuram", "Tiruchirappalli", "Tirunelveli", "Tiruppur", "Udaipur", "Ujjain", "Ulhasnagar", "Vadodara", "Varanasi", "Vasai-Virar",
    "Vijayawada", "Visakhapatnam", "Warangal"
];

function handleCityInput() {
    const input = document.getElementById('citySearch');
    const suggestionsContainer = document.getElementById('citySuggestions');
    const inputValue = input.value.toLowerCase().trim();

    if (inputValue.length === 0) {
        suggestionsContainer.classList.remove('show');
        return;
    }

    const filteredCities = cities.filter(city => 
        city.toLowerCase().includes(inputValue)
    ).slice(0, 10); // Show only first 10 matches

    if (filteredCities.length > 0) {
        suggestionsContainer.innerHTML = filteredCities.map(city => 
            `<div class="suggestion-item" data-city="${city}">${city}</div>`
        ).join('');
        suggestionsContainer.classList.add('show');

        // Add click listeners to suggestion items
        suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', function() {
                input.value = this.dataset.city;
                suggestionsContainer.classList.remove('show');
                searchHomes();
            });
        });
    } else {
        suggestionsContainer.classList.remove('show');
    }
}

function hideCitySuggestions() {
    setTimeout(() => {
        document.getElementById('citySuggestions').classList.remove('show');
    }, 200);
}

// Secure contact system
function showContactModal(propertyId) {
    if (!isLoggedIn) {
        showNotification('Please login to contact property owners.', 'error');
        showLoginModal();
        return;
    }

    const property = properties.find(p => p.id === propertyId);
    if (!property) return;

    // Create contact modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    `;

    modal.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 15px; max-width: 400px; width: 90%;">
            <h3 style="margin-bottom: 1rem; color: #333;">Contact Property Owner</h3>
            <p style="margin-bottom: 1rem; color: #666;">Property: ${property.title}</p>
            <div style="margin-bottom: 1rem;">
                <p style="color: #555; margin-bottom: 0.5rem;">Choose contact method:</p>
                ${property.phone ? `<button onclick="initiateCall('${propertyId}')" style="background: #28a745; color: white; border: none; padding: 0.8rem 1rem; border-radius: 6px; margin-right: 0.5rem; cursor: pointer;"><i class="fas fa-phone"></i> Call</button>` : ''}
                ${property.email ? `<button onclick="initiateEmail('${propertyId}')" style="background: #667eea; color: white; border: none; padding: 0.8rem 1rem; border-radius: 6px; cursor: pointer;"><i class="fas fa-envelope"></i> Email</button>` : ''}
            </div>
            <button onclick="closeContactModal()" style="background: #dc3545; color: white; border: none; padding: 0.8rem 1rem; border-radius: 6px; cursor: pointer; width: 100%;">Close</button>
        </div>
    `;

    document.body.appendChild(modal);
    window.currentContactModal = modal;
}

function closeContactModal() {
    if (window.currentContactModal) {
        document.body.removeChild(window.currentContactModal);
        window.currentContactModal = null;
    }
}

function initiateCall(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property && property.phone) {
        // Instead of showing the actual number, show a message that a connection request has been sent
        showNotification('Connection request sent! The owner will contact you shortly.', 'success');
        closeContactModal();
        
        // In a real app, this would send a notification to the property owner
        // and facilitate the connection without revealing phone numbers
    }
}

function initiateEmail(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (property && property.email) {
        // Create a secure email form instead of showing actual email
        showNotification('Secure message form opened! Send your inquiry without revealing your email.', 'info');
        closeContactModal();
        
        // In a real app, this would open a secure messaging system
    }
}

// Download app functionality
function downloadApp() {
    showNotification('App download feature coming soon!', 'info');
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status on page load
    checkAuthOnPageLoad();
    
    // Load saved language preference
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';
    changeLanguage(savedLanguage);
    
    // Close language menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.language-switcher')) {
            document.getElementById('languageMenu').classList.remove('show');
        }
    });

    // Close login modal when clicking outside
    window.addEventListener('click', function(event) {
        const loginModal = document.getElementById('loginModal');
        if (event.target === loginModal) {
            closeLoginModal();
        }
    });
    // Form submission
    document.getElementById('listingForm').addEventListener('submit', addListing);

    // Image upload handling
    document.getElementById('propertyImages').addEventListener('change', handleImageUpload);

    // Payment modal close
    document.querySelector('.close-modal').addEventListener('click', closePaymentModal);
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('paymentModal');
        if (event.target === modal) {
            closePaymentModal();
        }
    });

    // Initial display of all properties
    displaySearchResults(properties);

    // City search with suggestions
    const cityInput = document.getElementById('citySearch');
    cityInput.addEventListener('input', handleCityInput);
    cityInput.addEventListener('focus', handleCityInput);
    cityInput.addEventListener('blur', hideCitySuggestions);

    // Search on Enter key
    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('citySuggestions').classList.remove('show');
            searchHomes();
        }
    });

    // Auto-search when filters change
    document.getElementById('propertyType').addEventListener('change', function() {
        toggleBedroomFilter();
        searchHomes();
    });
    document.getElementById('priceRange').addEventListener('change', searchHomes);
    document.getElementById('bedroomFilter').addEventListener('change', searchHomes);
    document.getElementById('bathroomFilter').addEventListener('change', searchHomes);
    document.getElementById('genderFilter').addEventListener('change', searchHomes);
    document.getElementById('sortBy').addEventListener('change', searchHomes);

    // Hide suggestions when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.city-search-container')) {
            document.getElementById('citySuggestions').classList.remove('show');
        }
    });
});

// Add some CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);