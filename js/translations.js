// Multi-language Support for GrowSmart
const translations = {
    en: {
        // Navigation
        appName: "GrowSmart",
        navHome: "Home",
        navFeatures: "Features",
        navHowTo: "How It Works",
        navDiagnose: "Diagnose Now",
        
        // Hero Section
        heroBadge: "AI-Powered Agriculture",
        heroTitle1: "Diagnose Crop Diseases",
        heroTitle2: "Instantly with AR",
        heroSubtitle: "Point your camera at affected crops and get instant AI-powered diagnosis with visual AR overlays and treatment recommendations in your language.",
        startDiagnosis: "Start Diagnosis",
        learnMore: "Learn More",
        statFarmers: "Farmers Helped",
        statAccuracy: "Accuracy Rate",
        statDiseases: "Diseases Detected",
        
        // Features Section
        featuresTitle: "Powerful Features for Modern Farming",
        featuresSubtitle: "Everything you need to protect your crops and maximize yield",
        feature1Title: "AR Visual Detection",
        feature1Desc: "Real-time augmented reality overlays highlight affected areas on your crops with stunning visual accuracy",
        feature2Title: "AI-Powered Diagnosis",
        feature2Desc: "Google Gemini AI analyzes images instantly to identify diseases with industry-leading accuracy",
        feature3Title: "Multi-Language Support",
        feature3Desc: "Available in English and Kannada with more languages coming soon for accessible farming",
        feature4Title: "Instant Results",
        feature4Desc: "Get diagnosis and treatment recommendations in seconds, not hours or days",
        feature5Title: "Treatment Plans",
        feature5Desc: "Receive detailed, actionable treatment recommendations tailored to your specific crop disease",
        feature6Title: "Mobile Optimized",
        feature6Desc: "Works perfectly on any device - smartphone, tablet, or desktop with responsive design",
        feature7Title: "Diagnosis History",
        feature7Desc: "Track all your previous diagnoses and monitor crop health over time",
        feature8Title: "Offline Ready",
        feature8Desc: "Basic functionality works even without internet connection for remote farms",
        
        // How It Works
        howTitle: "How GrowSmart Works",
        howSubtitle: "Simple, fast, and effective in just 3 steps",
        step1Title: "Capture Image",
        step1Desc: "Open the camera and point it at the affected crop leaf, fruit, or plant",
        step2Title: "AI Analysis",
        step2Desc: "Our AI instantly analyzes the image and identifies disease symptoms with AR overlays",
        step3Title: "Get Treatment",
        step3Desc: "Receive detailed diagnosis and practical treatment recommendations in your language",
        
        // CTA Section
        ctaTitle: "Ready to Protect Your Crops?",
        ctaSubtitle: "Join thousands of farmers using AI to improve their harvest",
        ctaButton: "Start Free Diagnosis",
        
        // Camera Interface
        cameraTitle: "Scan Your Crop",
        cameraSubtitle: "Point camera at affected leaf or plant",
        uploadImage: "Upload",
        capture: "Capture",
        switchCam: "Switch",
        
        // Analysis View
        analysisTitle: "Analysis Results",
        analyzing: "Analyzing with AI...",
        diagnosisLabel: "Diagnosis",
        severityLabel: "Severity Level",
        treatmentLabel: "Treatment Recommendations",
        preventionLabel: "Prevention Tips",
        saveResult: "Save to History",
        scanAgain: "Scan Again",
        
        // History
        historyTitle: "Diagnosis History",
        back: "Back",
        
        // Footer
        footerDesc: "Empowering farmers with AI-powered crop disease diagnosis for a healthier harvest.",
        footerQuickLinks: "Quick Links",
        footerSupport: "Support",
        footerHelp: "Help Center",
        footerContact: "Contact Us",
        footerPrivacy: "Privacy Policy",
        footerRights: "All rights reserved.",
        
        // Severity Levels
        severityLow: "Low - Early Stage",
        severityMedium: "Medium - Requires Attention",
        severityHigh: "High - Immediate Action Required",
        
        // Messages
        noDiseaseDetected: "No disease detected. Your crop appears healthy!",
        errorAnalyzing: "Error analyzing image. Please try again.",
        cameraPermissionDenied: "Camera permission denied. Please enable camera access.",
        noHistoryYet: "No diagnosis history yet. Start your first scan!",
    },
    
    kn: {
        // Navigation (Kannada)
        appName: "ಗ್ರೋಸ್ಮಾರ್ಟ್",
        navHome: "ಮನೆ",
        navFeatures: "ವೈಶಿಷ್ಟ್ಯಗಳು",
        navHowTo: "ಹೇಗೆ ಬಳಸುವುದು",
        navDiagnose: "ಈಗ ಪರೀಕ್ಷಿಸಿ",
        
        // Hero Section
        heroBadge: "AI-ಚಾಲಿತ ಕೃಷಿ",
        heroTitle1: "ಬೆಳೆ ರೋಗಗಳನ್ನು",
        heroTitle2: "ತಕ್ಷಣ ಪತ್ತೆ ಮಾಡಿ",
        heroSubtitle: "ನಿಮ್ಮ ಕ್ಯಾಮರಾವನ್ನು ಬೆಳೆಯ ಮೇಲೆ ತೋರಿಸಿ ಮತ್ತು AR ಓವರ್ಲೇಗಳು ಮತ್ತು ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳೊಂದಿಗೆ ತಕ್ಷಣ AI-ಚಾಲಿತ ರೋಗನಿರ್ಣಯ ಪಡೆಯಿರಿ.",
        startDiagnosis: "ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ",
        learnMore: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
        statFarmers: "ರೈತರಿಗೆ ಸಹಾಯ",
        statAccuracy: "ನಿಖರತೆ ದರ",
        statDiseases: "ರೋಗಗಳನ್ನು ಪತ್ತೆ ಮಾಡಲಾಗಿದೆ",
        
        // Features Section
        featuresTitle: "ಆಧುನಿಕ ಕೃಷಿಗಾಗಿ ಶಕ್ತಿಶಾಲಿ ವೈಶಿಷ್ಟ್ಯಗಳು",
        featuresSubtitle: "ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಲು ಮತ್ತು ಇಳುವರಿ ಹೆಚ್ಚಿಸಲು ಅಗತ್ಯವಿರುವ ಎಲ್ಲವೂ",
        feature1Title: "AR ದೃಶ್ಯ ಪತ್ತೆ",
        feature1Desc: "ನೈಜ-ಸಮಯದ ವರ್ಧಿತ ರಿಯಾಲಿಟಿ ಓವರ್ಲೇಗಳು ನಿಮ್ಮ ಬೆಳೆಗಳ ಮೇಲೆ ಪೀಡಿತ ಪ್ರದೇಶಗಳನ್ನು ಬೆರಗುಗೊಳಿಸುವ ನಿಖರತೆಯೊಂದಿಗೆ ಹೈಲೈಟ್ ಮಾಡುತ್ತವೆ",
        feature2Title: "AI-ಚಾಲಿತ ರೋಗನಿರ್ಣಯ",
        feature2Desc: "Google Gemini AI ಚಿತ್ರಗಳನ್ನು ತಕ್ಷಣವೇ ವಿಶ್ಲೇಷಿಸುತ್ತದೆ ಮತ್ತು ಉದ್ಯಮ-ಪ್ರಮುಖ ನಿಖರತೆಯೊಂದಿಗೆ ರೋಗಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ",
        feature3Title: "ಬಹು-ಭಾಷಾ ಬೆಂಬಲ",
        feature3Desc: "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯವಿದೆ, ಹೆಚ್ಚಿನ ಭಾಷೆಗಳು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿವೆ",
        feature4Title: "ತತ್ಕ್ಷಣ ಫಲಿತಾಂಶಗಳು",
        feature4Desc: "ಗಂಟೆಗಳು ಅಥವಾ ದಿನಗಳಲ್ಲ, ಸೆಕೆಂಡುಗಳಲ್ಲಿ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ",
        feature5Title: "ಚಿಕಿತ್ಸಾ ಯೋಜನೆಗಳು",
        feature5Desc: "ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಬೆಳೆ ರೋಗಕ್ಕೆ ಅನುಗುಣವಾಗಿ ವಿವರವಾದ, ಕಾರ್ಯಸಾಧ್ಯವಾದ ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳನ್ನು ಸ್ವೀಕರಿಸಿ",
        feature6Title: "ಮೊಬೈಲ್ ಆಪ್ಟಿಮೈಸ್ ಮಾಡಲಾಗಿದೆ",
        feature6Desc: "ಯಾವುದೇ ಸಾಧನದಲ್ಲಿ ಪರಿಪೂರ್ಣವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ - ಸ್ಮಾರ್ಟ್ಫೋನ್, ಟ್ಯಾಬ್ಲೆಟ್ ಅಥವಾ ಡೆಸ್ಕ್ಟಾಪ್",
        feature7Title: "ರೋಗನಿರ್ಣಯ ಇತಿಹಾಸ",
        feature7Desc: "ನಿಮ್ಮ ಹಿಂದಿನ ಎಲ್ಲಾ ರೋಗನಿರ್ಣಯಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಕಾಲಾನಂತರದಲ್ಲಿ ಬೆಳೆ ಆರೋಗ್ಯವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ",
        feature8Title: "ಆಫ್ಲೈನ್ ಸಿದ್ಧ",
        feature8Desc: "ದೂರದ ಕೃಷಿಭೂಮಿಗಳಿಗಾಗಿ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲದೆಯೂ ಮೂಲಭೂತ ಕಾರ್ಯವು ಕೆಲಸ ಮಾಡುತ್ತದೆ",
        
        // How It Works
        howTitle: "ಗ್ರೋಸ್ಮಾರ್ಟ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
        howSubtitle: "ಕೇವಲ 3 ಹಂತಗಳಲ್ಲಿ ಸರಳ, ವೇಗದ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ",
        step1Title: "ಚಿತ್ರ ತೆಗೆಯಿರಿ",
        step1Desc: "ಕ್ಯಾಮರಾ ತೆರೆಯಿರಿ ಮತ್ತು ಪೀಡಿತ ಬೆಳೆ ಎಲೆ, ಹಣ್ಣು ಅಥವಾ ಸಸ್ಯದ ಮೇಲೆ ತೋರಿಸಿ",
        step2Title: "AI ವಿಶ್ಲೇಷಣೆ",
        step2Desc: "ನಮ್ಮ AI ತಕ್ಷಣವೇ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ ಮತ್ತು AR ಓವರ್ಲೇಗಳೊಂದಿಗೆ ರೋಗ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸುತ್ತದೆ",
        step3Title: "ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ",
        step3Desc: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ವಿವರವಾದ ರೋಗನಿರ್ಣಯ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳನ್ನು ಸ್ವೀಕರಿಸಿ",
        
        // CTA Section
        ctaTitle: "ನಿಮ್ಮ ಬೆಳೆಗಳನ್ನು ರಕ್ಷಿಸಲು ಸಿದ್ಧರಾಗಿದ್ದೀರಾ?",
        ctaSubtitle: "ತಮ್ಮ ಸುಗ್ಗಿಯನ್ನು ಸುಧಾರಿಸಲು AI ಬಳಸುವ ಸಾವಿರಾರು ರೈತರನ್ನು ಸೇರಿಕೊಳ್ಳಿ",
        ctaButton: "ಉಚಿತ ರೋಗನಿರ್ಣಯ ಪ್ರಾರಂಭಿಸಿ",
        
        // Camera Interface
        cameraTitle: "ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
        cameraSubtitle: "ಪೀಡಿತ ಎಲೆ ಅಥವಾ ಸಸ್ಯದ ಮೇಲೆ ಕ್ಯಾಮರಾ ತೋರಿಸಿ",
        uploadImage: "ಅಪ್ಲೋಡ್",
        capture: "ತೆಗೆಯಿರಿ",
        switchCam: "ಬದಲಿಸಿ",
        
        // Analysis View
        analysisTitle: "ವಿಶ್ಲೇಷಣೆ ಫಲಿತಾಂಶಗಳು",
        analyzing: "AI ಯೊಂದಿಗೆ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
        diagnosisLabel: "ರೋಗನಿರ್ಣಯ",
        severityLabel: "ತೀವ್ರತೆಯ ಮಟ್ಟ",
        treatmentLabel: "ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳು",
        preventionLabel: "ತಡೆಗಟ್ಟುವ ಸಲಹೆಗಳು",
        saveResult: "ಇತಿಹಾಸಕ್ಕೆ ಉಳಿಸಿ",
        scanAgain: "ಮತ್ತೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
        
        // History
        historyTitle: "ರೋಗನಿರ್ಣಯ ಇತಿಹಾಸ",
        back: "ಹಿಂದೆ",
        
        // Footer
        footerDesc: "ಆರೋಗ್ಯಕರ ಸುಗ್ಗಿಗಾಗಿ AI-ಚಾಲಿತ ಬೆಳೆ ರೋಗ ರೋಗನಿರ್ಣಯದೊಂದಿಗೆ ರೈತರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುವುದು.",
        footerQuickLinks: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
        footerSupport: "ಬೆಂಬಲ",
        footerHelp: "ಸಹಾಯ ಕೇಂದ್ರ",
        footerContact: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
        footerPrivacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
        footerRights: "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
        
        // Severity Levels
        severityLow: "ಕಡಿಮೆ - ಆರಂಭಿಕ ಹಂತ",
        severityMedium: "ಮಧ್ಯಮ - ಗಮನ ಅಗತ್ಯವಿದೆ",
        severityHigh: "ಹೆಚ್ಚಿನ - ತಕ್ಷಣದ ಕ್ರಮ ಅಗತ್ಯವಿದೆ",
        
        // Messages
        noDiseaseDetected: "ಯಾವುದೇ ರೋಗ ಪತ್ತೆಯಾಗಿಲ್ಲ. ನಿಮ್ಮ ಬೆಳೆ ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತದೆ!",
        errorAnalyzing: "ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುವಲ್ಲಿ ದೋಷ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        cameraPermissionDenied: "ಕ್ಯಾಮರಾ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಕ್ಯಾಮರಾ ಪ್ರವೇಶವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
        noHistoryYet: "ಇನ್ನೂ ರೋಗನಿರ್ಣಯ ಇತಿಹಾಸವಿಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ!",
    }
};

// Current language state
let currentLanguage = 'en';

// Initialize translations
function initializeTranslations() {
    const savedLang = localStorage.getItem('growsmart_language') || 'en';
    setLanguage(savedLang);
    
    // Add language toggle event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.dataset.lang;
            setLanguage(lang);
        });
    });
}

// Set language and update UI
function setLanguage(lang) {
    if (!translations[lang]) {
        console.error('Language not supported:', lang);
        return;
    }
    
    currentLanguage = lang;
    localStorage.setItem('growsmart_language', lang);
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Get translation for a key
function translate(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeTranslations);
