// Main application logic for GrowSmart
let diagnosisHistory = [];
window.currentResult = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Load history from localStorage
    loadHistory();
    
    // Set up mobile menu
    setupMobileMenu();
    
    // Set up smooth scrolling
    setupSmoothScrolling();
    
    // Add scroll effects
    setupScrollEffects();
});

// Load diagnosis history from localStorage
function loadHistory() {
    const saved = localStorage.getItem('growsmart_history');
    if (saved) {
        try {
            diagnosisHistory = JSON.parse(saved);
        } catch (error) {
            console.error('Error loading history:', error);
            diagnosisHistory = [];
        }
    }
}

// Save diagnosis history to localStorage
function saveHistory() {
    try {
        localStorage.setItem('growsmart_history', JSON.stringify(diagnosisHistory));
    } catch (error) {
        console.error('Error saving history:', error);
    }
}

// Start diagnosis - open camera modal
function startDiagnosis() {
    const modal = document.getElementById('diagnosisModal');
    modal.classList.add('active');
    
    // Show camera view
    showCamera();
    
    // Initialize camera
    window.cameraModule.initializeCamera();
}

// Close diagnosis modal
function closeDiagnosis() {
    const modal = document.getElementById('diagnosisModal');
    modal.classList.remove('active');
    
    // Stop camera
    window.cameraModule.stopCamera();
    
    // Reset views
    document.getElementById('cameraView').style.display = 'block';
    document.getElementById('analysisView').style.display = 'none';
    document.getElementById('historyView').style.display = 'none';
}

// Show camera view
function showCamera() {
    document.getElementById('cameraView').style.display = 'block';
    document.getElementById('analysisView').style.display = 'none';
    document.getElementById('historyView').style.display = 'none';
    window.cameraModule.initializeCamera();
}

// Reset diagnosis to take new scan
function resetDiagnosis() {
    window.currentResult = null;
    showCamera();
}

// Save current result to history
function saveToHistory() {
    if (!window.currentResult) return;
    
    // Add to history array
    diagnosisHistory.unshift({
        ...window.currentResult,
        id: Date.now()
    });
    
    // Keep only last 50 diagnoses
    if (diagnosisHistory.length > 50) {
        diagnosisHistory = diagnosisHistory.slice(0, 50);
    }
    
    // Save to localStorage
    saveHistory();
    
    // Show confirmation
    alert(currentLanguage === 'kn' ? 
        'ಇತಿಹಾಸಕ್ಕೆ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!' : 
        'Successfully saved to history!');
}

// Show history view
function showHistory() {
    const modal = document.getElementById('diagnosisModal');
    modal.classList.add('active');
    
    document.getElementById('cameraView').style.display = 'none';
    document.getElementById('analysisView').style.display = 'none';
    document.getElementById('historyView').style.display = 'block';
    
    renderHistory();
}

// Render history list
function renderHistory() {
    const historyList = document.getElementById('historyList');
    
    if (diagnosisHistory.length === 0) {
        historyList.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #6b7280;">
                <i class="fas fa-history" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.3;"></i>
                <p style="font-size: 1.125rem;">${translate('noHistoryYet')}</p>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = diagnosisHistory.map(item => {
        const date = new Date(item.timestamp);
        const formattedDate = date.toLocaleDateString(currentLanguage === 'kn' ? 'kn-IN' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="history-item" onclick="viewHistoryItem(${item.id})">
                <img src="${item.imageData}" alt="Diagnosis" class="history-item-image">
                <div class="history-item-content">
                    <div class="history-item-title">${item.result.diseaseName}</div>
                    <div class="history-item-date">${formattedDate}</div>
                </div>
            </div>
        `;
    }).join('');
}

// View a specific history item
function viewHistoryItem(id) {
    const item = diagnosisHistory.find(h => h.id === id);
    if (!item) return;
    
    // Set as current result and show analysis view
    window.currentResult = item;
    capturedImageData = item.imageData;
    
    document.getElementById('cameraView').style.display = 'none';
    document.getElementById('historyView').style.display = 'none';
    document.getElementById('analysisView').style.display = 'block';
    
    // Display the historical result
    const capturedImage = document.getElementById('capturedImage');
    capturedImage.src = item.imageData;
    
    document.getElementById('loadingSpinner').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    
    // Populate results
    const result = item.result;
    
    document.getElementById('diagnosisResult').innerHTML = `
        <h4>${result.diseaseName}</h4>
        <p>${result.description}</p>
    `;
    
    const severityEl = document.getElementById('severityResult');
    const severityClass = result.severity.toLowerCase();
    const severityText = translate(`severity${result.severity}`);
    
    severityEl.innerHTML = `
        <div class="severity-fill severity-${severityClass}" style="width: ${result.severityPercent}%">
            ${severityText}
        </div>
    `;
    
    document.getElementById('treatmentResult').innerHTML = result.treatment;
    document.getElementById('preventionResult').innerHTML = result.prevention;
    
    // Draw overlays if disease detected
    capturedImage.onload = () => {
        if (result.hasDisease) {
            const regions = window.cameraModule.generateMockRegions(capturedImage.naturalWidth, capturedImage.naturalHeight);
            window.cameraModule.drawDiseaseOverlays(regions);
        }
    };
}

// Set up mobile menu
function setupMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.querySelector('.nav-menu');
    
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
            });
        });
    }
}

// Set up smooth scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll to section helper
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Set up scroll effects
function setupScrollEffects() {
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature cards and steps
    document.querySelectorAll('.feature-card, .step').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Service Worker registration for offline support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}

// Handle online/offline status
window.addEventListener('online', () => {
    console.log('App is online');
});

window.addEventListener('offline', () => {
    console.log('App is offline - using fallback mode');
});

// ===========================
// Advanced Features Functions
// ===========================

// Current detection mode
let detectionMode = 'disease'; // disease, pest, soil, growth

// Toggle features menu
function toggleFeaturesMenu() {
    const menu = document.getElementById('featureMenuItems');
    menu.classList.toggle('active');
}

// Weather Panel Functions
async function showWeatherPanel() {
    const modal = document.getElementById('weatherPanel');
    const content = document.getElementById('weatherContent');
    modal.classList.add('active');
    
    content.innerHTML = '<div class="loading-spinner"><div class="spinner"></div><p>Fetching weather data...</p></div>';
    
    try {
        // Get user location
        const location = await weatherService.getUserLocation();
        
        // Fetch weather data
        const weather = await weatherService.getCurrentWeather(location.lat, location.lon);
        const forecast = await weatherService.getForecast(location.lat, location.lon);
        const risks = weatherService.assessDiseaseRisk(weather, forecast);
        
        // Display weather
        content.innerHTML = renderWeatherPanel(weather, forecast, risks);
    } catch (error) {
        console.error('Weather error:', error);
        // Show mock data
        const weather = weatherService.getMockWeather();
        const forecast = weatherService.getMockForecast();
        const risks = weatherService.assessDiseaseRisk(weather, forecast);
        content.innerHTML = renderWeatherPanel(weather, forecast, risks);
    }
}

function closeWeatherPanel() {
    document.getElementById('weatherPanel').classList.remove('active');
}

function renderWeatherPanel(weather, forecast, risks) {
    return `
        <div class="current-weather">
            <div class="weather-card">
                <i class="fas fa-thermometer-half"></i>
                <div class="weather-value">${weather.temperature}°C</div>
                <div class="weather-label">Temperature</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-tint"></i>
                <div class="weather-value">${weather.humidity}%</div>
                <div class="weather-label">Humidity</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-wind"></i>
                <div class="weather-value">${weather.windSpeed} m/s</div>
                <div class="weather-label">Wind Speed</div>
            </div>
            <div class="weather-card">
                <i class="fas fa-eye"></i>
                <div class="weather-value">${weather.visibility} km</div>
                <div class="weather-label">Visibility</div>
            </div>
        </div>
        
        <div class="forecast-section">
            <h3><i class="fas fa-calendar-alt"></i> 5-Day Forecast</h3>
            <div class="forecast-grid">
                ${forecast.map(day => `
                    <div class="forecast-day">
                        <div style="font-weight: 600;">${day.date.toLocaleDateString('en', {weekday: 'short'})}</div>
                        <i class="fas fa-cloud-sun" style="font-size: 2rem; color: var(--primary-green); margin: 0.5rem 0;"></i>
                        <div>${day.tempMax}° / ${day.tempMin}°</div>
                        <div style="font-size: 0.75rem; color: var(--gray-700);">${day.description}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="risk-alerts">
            <h3><i class="fas fa-exclamation-triangle"></i> Disease Risk Assessment</h3>
            ${risks.map(risk => `
                <div class="risk-alert ${risk.level.toLowerCase()}">
                    <h4><i class="fas fa-shield-alt"></i> ${risk.type} - ${risk.level} Risk</h4>
                    <p>${risk.reason}</p>
                    <ul>
                        ${risk.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
            `).join('')}
        </div>
    `;
}

// Analytics Dashboard Functions
async function showAnalyticsDashboard() {
    const modal = document.getElementById('analyticsDashboard');
    const content = document.getElementById('analyticsContent');
    modal.classList.add('active');
    
    const stats = analyticsManager.getStatistics();
    const trends = analyticsManager.getTrends();
    
    content.innerHTML = renderAnalyticsDashboard(stats, trends);
}

function closeAnalyticsDashboard() {
    document.getElementById('analyticsDashboard').classList.remove('active');
}

function renderAnalyticsDashboard(stats, trends) {
    const activity = stats.recentActivity;
    const maxActivity = Math.max(...Object.values(activity), 1);
    
    return `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-card-icon"><i class="fas fa-microscope"></i></div>
                <div class="stat-card-value">${stats.totalScans}</div>
                <div class="stat-card-label">Total Scans</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-icon"><i class="fas fa-virus"></i></div>
                <div class="stat-card-value">${stats.uniqueDiseases}</div>
                <div class="stat-card-label">Diseases Found</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-icon"><i class="fas fa-leaf"></i></div>
                <div class="stat-card-value">${stats.uniqueCrops}</div>
                <div class="stat-card-label">Crops Scanned</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-icon"><i class="fas fa-chart-line"></i></div>
                <div class="stat-card-value">${stats.avgConfidence}%</div>
                <div class="stat-card-label">Avg Confidence</div>
            </div>
        </div>
        
        <div class="health-score">
            <h3><i class="fas fa-heartbeat"></i> Overall Crop Health Score</h3>
            <div class="health-score-circle" style="--score-percent: ${stats.healthScore}%">
                <div class="health-score-inner">
                    <div style="color: var(--primary-green);">${stats.healthScore}</div>
                </div>
            </div>
            <p style="color: var(--gray-700); margin-top: 1rem;">
                ${stats.healthScore >= 80 ? 'Excellent health! Keep up the good work.' :
                  stats.healthScore >= 60 ? 'Good health, but watch for issues.' :
                  stats.healthScore >= 40 ? 'Moderate health, take preventive action.' :
                  'Poor health, immediate attention needed!'}
            </p>
        </div>
        
        <div class="chart-container">
            <h3><i class="fas fa-calendar-week"></i> Activity Last 7 Days</h3>
            <div class="chart-bars">
                ${Object.entries(activity).map(([date, count]) => `
                    <div class="chart-bar" style="height: ${(count / maxActivity * 100) || 5}%">
                        <div class="chart-bar-value">${count}</div>
                        <div class="chart-bar-label">${new Date(date).toLocaleDateString('en', {month: 'short', day: 'numeric'})}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="chart-container">
            <h3><i class="fas fa-exclamation-circle"></i> Severity Distribution</h3>
            <div class="chart-bars">
                ${Object.entries(stats.severityDistribution).map(([level, count]) => `
                    <div class="chart-bar" style="height: ${(count / stats.totalScans * 100) || 5}%">
                        <div class="chart-bar-value">${count}</div>
                        <div class="chart-bar-label">${level}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

async function exportAnalytics() {
    const stats = analyticsManager.getStatistics();
    await pdfExporter.exportAnalyticsReport(stats);
}

// Detection Modes Functions
function showDetectionModes() {
    document.getElementById('detectionModesPanel').classList.add('active');
}

function closeDetectionModes() {
    document.getElementById('detectionModesPanel').classList.remove('active');
}

function selectMode(mode) {
    detectionMode = mode;
    closeDetectionModes();
    
    const modeNames = {
        disease: 'Disease Detection',
        pest: 'Pest Detection',
        soil: 'Soil Health Analysis',
        growth: 'Growth Tracking'
    };
    
    alert(`Mode changed to: ${modeNames[mode]}`);
    voiceAssistant.speak(`${modeNames[mode]} mode activated`);
    
    // Start diagnosis with selected mode
    startDiagnosis();
}

// Enhanced diagnosis function with mode support
async function performAdvancedDiagnosis(imageData) {
    try {
        let result;
        
        switch (detectionMode) {
            case 'disease':
                result = await window.advancedAI.advancedDiseaseDetection(imageData);
                break;
            case 'pest':
                result = await window.advancedAI.detectPests(imageData);
                break;
            case 'soil':
                result = await window.advancedAI.analyzeSoilHealth(imageData);
                break;
            case 'growth':
                // For growth, we need multiple images
                alert('Please select previous images for comparison');
                return null;
            default:
                result = await window.advancedAI.advancedDiseaseDetection(imageData);
        }
        
        // Record in analytics
        if (detectionMode === 'disease') {
            analyticsManager.recordDiagnosis(result);
        } else if (detectionMode === 'pest') {
            analyticsManager.recordPest(result.pestName || 'Unknown');
        } else if (detectionMode === 'soil') {
            analyticsManager.recordSoilAnalysis();
        }
        
        // Announce results with voice
        if (result && result.diseaseName) {
            voiceAssistant.announceDiagnosisResults(result);
        }
        
        return result;
    } catch (error) {
        console.error('Advanced diagnosis error:', error);
        throw error;
    }
}

// Export PDF of current diagnosis
async function exportCurrentDiagnosis() {
    if (!window.currentResult) {
        alert('No diagnosis to export!');
        return;
    }
    
    await pdfExporter.exportDiagnosisReport(window.currentResult.result, window.currentResult.imageData);
}

// Share results
function shareResults() {
    if (!window.currentResult) {
        alert('No results to share!');
        return;
    }
    
    const text = `GrowSmart Diagnosis: ${window.currentResult.result.diseaseName}\nSeverity: ${window.currentResult.result.severity}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'GrowSmart Diagnosis',
            text: text,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text).then(() => {
            alert('Results copied to clipboard!');
        });
    }
}

// Export functions for global access
window.startDiagnosis = startDiagnosis;
window.closeDiagnosis = closeDiagnosis;
window.showCamera = showCamera;
window.resetDiagnosis = resetDiagnosis;
window.saveToHistory = saveToHistory;
window.showHistory = showHistory;
window.viewHistoryItem = viewHistoryItem;
window.scrollToSection = scrollToSection;

// Advanced features exports
window.toggleFeaturesMenu = toggleFeaturesMenu;
window.showWeatherPanel = showWeatherPanel;
window.closeWeatherPanel = closeWeatherPanel;
window.showAnalyticsDashboard = showAnalyticsDashboard;
window.closeAnalyticsDashboard = closeAnalyticsDashboard;
window.exportAnalytics = exportAnalytics;
window.showDetectionModes = showDetectionModes;
window.closeDetectionModes = closeDetectionModes;
window.selectMode = selectMode;
window.performAdvancedDiagnosis = performAdvancedDiagnosis;
window.exportCurrentDiagnosis = exportCurrentDiagnosis;
window.shareResults = shareResults;
