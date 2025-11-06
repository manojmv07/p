// Advanced AI Features for GrowSmart
// Enhanced AI analysis with multiple detection modes

// Disease Detection with Advanced Analysis
async function advancedDiseaseDetection(imageData) {
    try {
        const base64Image = imageData.split(',')[1];
        
        const prompt = currentLanguage === 'kn' ? `
ನೀವು ಕೃಷಿ ರೋಗಶಾಸ್ತ್ರಜ್ಞರು. ಈ ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ವಿವರವಾದ ವರದಿ ಒದಗಿಸಿ:

1. ರೋಗದ ಹೆಸರು ಮತ್ತು ವೈಜ್ಞಾನಿಕ ನಾಮ
2. ವಿಶ್ವಾಸ ಮಟ್ಟ (ಶೇಕಡಾವಾರು)
3. ಬೆಳೆಯ ಪ್ರಕಾರ
4. ತೀವ್ರತೆಯ ಮಟ್ಟ (ಕಡಿಮೆ/ಮಧ್ಯಮ/ಹೆಚ್ಚಿನ/ನಿರ್ಣಾಯಕ)
5. ಲಕ್ಷಣಗಳ ವಿವರಣೆ
6. ಕಾರಣಗಳು ಮತ್ತು ಅಂಶಗಳು
7. ತಕ್ಷಣದ ಚಿಕಿತ್ಸೆ ಯೋಜನೆ
8. ದೀರ್ಘಾವಧಿಯ ಚಿಕಿತ್ಸೆ
9. ಸಾವಯವ ಆಯ್ಕೆಗಳು
10. ರಾಸಾಯನಿಕ ಆಯ್ಕೆಗಳು (ಸುರಕ್ಷತಾ ಮುನ್ನೆಚ್ಚರಿಕೆಗಳೊಂದಿಗೆ)
11. ತಡೆಗಟ್ಟುವ ತಂತ್ರಗಳು
12. ಚೇತರಿಕೆ ಸಮಯ
13. ಆರ್ಥಿಕ ಪ್ರಭಾವ
14. ಅನುಸರಣಾ ಕ್ರಮಗಳು

JSON ಸ್ವರೂಪದಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯಿಸಿ.
` : `
You are an expert agricultural pathologist with 20 years of experience. Analyze this crop image comprehensively:

1. Disease Name & Scientific Name
2. Confidence Level (percentage)
3. Affected Crop Type
4. Disease Severity (Low/Medium/High/Critical)
5. Detailed Symptoms Description
6. Root Causes and Contributing Factors
7. Immediate Treatment Plan (next 24-48 hours)
8. Long-term Treatment Strategy
9. Organic Treatment Options (with application methods)
10. Chemical Treatment Options (with safety precautions and PPE requirements)
11. Prevention Strategies for Future
12. Expected Recovery Timeline
13. Economic Impact Assessment
14. Recommended Follow-up Actions
15. Similar Diseases to Rule Out
16. Weather Conditions That May Worsen/Improve Situation

Respond in JSON format with clear structure.
`;

        const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: prompt },
                        {
                            inline_data: {
                                mime_type: "image/jpeg",
                                data: base64Image
                            }
                        }
                    ]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 4096,
                }
            })
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        
        const data = await response.json();
        return parseAdvancedResponse(data.candidates[0].content.parts[0].text);
        
    } catch (error) {
        console.error('Advanced Disease Detection Error:', error);
        throw error;
    }
}

// Pest Detection
async function detectPests(imageData) {
    try {
        const base64Image = imageData.split(',')[1];
        
        const prompt = currentLanguage === 'kn' ? `
ನೀವು ಕೃಷಿ ಕೀಟಶಾಸ್ತ್ರಜ್ಞರು. ಈ ಚಿತ್ರದಲ್ಲಿ ಕೀಟಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ:

1. ಕೀಟದ ಹೆಸರು
2. ಕೀಟದ ಪ್ರಕಾರ
3. ಸೋಂಕಿನ ಮಟ್ಟ
4. ಹಾನಿ ಮೌಲ್ಯಮಾಪನ
5. ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳು
6. ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕಗಳು
7. ತಡೆಗಟ್ಟುವ ವಿಧಾನಗಳು

JSON ಸ್ವರೂಪದಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯಿಸಿ.
` : `
You are an expert entomologist specializing in agricultural pests. Analyze this image for pest infestations:

1. Pest Identification (Common & Scientific Name)
2. Pest Type (Insect/Mite/Nematode/Mollusc/etc)
3. Infestation Level (Light/Moderate/Severe)
4. Damage Assessment (Current & Potential)
5. Life Cycle Stage Visible
6. Treatment Recommendations (Biological/Chemical/Cultural)
7. Natural Predators & Beneficial Insects
8. Prevention Methods
9. Monitoring Strategy
10. Economic Threshold Level

Respond in JSON format.
`;

        const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: prompt },
                        { inline_data: { mime_type: "image/jpeg", data: base64Image } }
                    ]
                }],
                generationConfig: {
                    temperature: 0.3,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 2048,
                }
            })
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        
        const data = await response.json();
        return parsePestResponse(data.candidates[0].content.parts[0].text);
        
    } catch (error) {
        console.error('Pest Detection Error:', error);
        throw error;
    }
}

// Soil Health Analysis
async function analyzeSoilHealth(imageData) {
    try {
        const base64Image = imageData.split(',')[1];
        
        const prompt = `
Analyze this soil image and provide comprehensive soil health assessment:

1. Soil Type Classification
2. Texture (Sand/Silt/Clay percentages estimate)
3. Moisture Level
4. Color Analysis (what it indicates)
5. Visible Nutrient Deficiencies
6. pH Level Estimate
7. Organic Matter Content Estimate
8. Soil Structure Quality
9. Compaction Issues
10. Recommendations for Improvement
11. Suitable Crops for This Soil
12. Amendment Suggestions

Respond in JSON format.
`;

        const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: prompt },
                        { inline_data: { mime_type: "image/jpeg", data: base64Image } }
                    ]
                }],
                generationConfig: {
                    temperature: 0.4,
                    topK: 40,
                    maxOutputTokens: 2048,
                }
            })
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        
        const data = await response.json();
        return parseSoilResponse(data.candidates[0].content.parts[0].text);
        
    } catch (error) {
        console.error('Soil Analysis Error:', error);
        throw error;
    }
}

// Growth Tracking Analysis
async function analyzeGrowthProgress(images) {
    try {
        const imageParts = images.map((img, index) => ({
            inline_data: {
                mime_type: "image/jpeg",
                data: img.split(',')[1]
            }
        }));
        
        const prompt = `
Compare these plant images taken over time (chronological order) and provide growth analysis:

1. Growth Rate Assessment
2. Health Status Progression
3. Development Stage for Each Image
4. Anomalies or Issues Detected
5. Nutritional Status Indicators
6. Stress Factors Observed
7. Growth Pattern (Normal/Stunted/Accelerated)
8. Predictions for Next Growth Stage
9. Recommendations for Optimal Growth
10. Comparison with Expected Growth Standards

Respond in JSON format with detailed analysis.
`;

        const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }, ...imageParts]
                }],
                generationConfig: {
                    temperature: 0.4,
                    maxOutputTokens: 3072,
                }
            })
        });

        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        
        const data = await response.json();
        return parseGrowthResponse(data.candidates[0].content.parts[0].text);
        
    } catch (error) {
        console.error('Growth Analysis Error:', error);
        throw error;
    }
}

// Parse Advanced Response
function parseAdvancedResponse(text) {
    try {
        // Try to parse as JSON first
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
    } catch (e) {
        console.warn('JSON parse failed, using text parsing');
    }
    
    // Fallback to text parsing
    return {
        diseaseName: extractValue(text, /disease name|ರೋಗದ ಹೆಸರು/i),
        confidence: extractValue(text, /confidence|ವಿಶ್ವಾಸ/i),
        cropType: extractValue(text, /crop type|ಬೆಳೆಯ ಪ್ರಕಾರ/i),
        severity: extractValue(text, /severity|ತೀವ್ರತೆ/i),
        symptoms: extractValue(text, /symptoms|ಲಕ್ಷಣಗಳು/i),
        causes: extractValue(text, /causes|ಕಾರಣಗಳು/i),
        immediateTreatment: extractValue(text, /immediate|ತಕ್ಷಣದ/i),
        longTermTreatment: extractValue(text, /long.term|ದೀರ್ಘಾವಧಿ/i),
        organicOptions: extractValue(text, /organic|ಸಾವಯವ/i),
        chemicalOptions: extractValue(text, /chemical|ರಾಸಾಯನಿಕ/i),
        prevention: extractValue(text, /prevention|ತಡೆಗಟ್ಟುವ/i),
        recoveryTime: extractValue(text, /recovery|ಚೇತರಿಕೆ/i),
        economicImpact: extractValue(text, /economic|ಆರ್ಥಿಕ/i),
        followUp: extractValue(text, /follow.up|ಅನುಸರಣಾ/i),
        hasDisease: !text.toLowerCase().includes('healthy') && !text.includes('ಆರೋಗ್ಯಕರ')
    };
}

// Parse Pest Response
function parsePestResponse(text) {
    try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) return JSON.parse(jsonMatch[0]);
    } catch (e) {}
    
    return {
        pestName: extractValue(text, /pest.*name|ಕೀಟದ.*ಹೆಸರು/i),
        pestType: extractValue(text, /pest type|ಕೀಟದ ಪ್ರಕಾರ/i),
        infestationLevel: extractValue(text, /infestation|ಸೋಂಕು/i),
        damage: extractValue(text, /damage|ಹಾನಿ/i),
        treatment: extractValue(text, /treatment|ಚಿಕಿತ್ಸೆ/i),
        naturalPredators: extractValue(text, /predator|ಪರಭಕ್ಷಕ/i),
        prevention: extractValue(text, /prevention|ತಡೆಗಟ್ಟುವ/i)
    };
}

// Parse Soil Response
function parseSoilResponse(text) {
    try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) return JSON.parse(jsonMatch[0]);
    } catch (e) {}
    
    return {
        soilType: extractValue(text, /soil type/i),
        texture: extractValue(text, /texture/i),
        moisture: extractValue(text, /moisture/i),
        nutrients: extractValue(text, /nutrient/i),
        pH: extractValue(text, /ph level/i),
        organicMatter: extractValue(text, /organic matter/i),
        recommendations: extractValue(text, /recommendation/i)
    };
}

// Parse Growth Response
function parseGrowthResponse(text) {
    try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) return JSON.parse(jsonMatch[0]);
    } catch (e) {}
    
    return {
        growthRate: extractValue(text, /growth rate/i),
        healthStatus: extractValue(text, /health status/i),
        stage: extractValue(text, /stage/i),
        anomalies: extractValue(text, /anomal/i),
        nutrition: extractValue(text, /nutrition/i),
        predictions: extractValue(text, /prediction/i),
        recommendations: extractValue(text, /recommendation/i)
    };
}

// Helper to extract values from text
function extractValue(text, pattern) {
    const lines = text.split('\n');
    for (let line of lines) {
        if (pattern.test(line)) {
            return line.replace(/^\d+\.\s*/, '')
                      .replace(/\*\*/g, '')
                      .replace(pattern, '')
                      .replace(/[:：]\s*/, '')
                      .trim();
        }
    }
    return '';
}

// Export functions
window.advancedAI = {
    advancedDiseaseDetection,
    detectPests,
    analyzeSoilHealth,
    analyzeGrowthProgress
};
