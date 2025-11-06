// AI Analysis using Google Gemini API
const GEMINI_API_KEY = 'AIzaSyBaPW9f5Xpy3fh8YODCMQKQbNW99jKNjFQ';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

// Analyze image with Gemini AI
async function analyzeImage(imageData) {
    try {
        // Remove data URL prefix
        const base64Image = imageData.split(',')[1];
        
        // Prepare prompt based on current language
        const prompt = currentLanguage === 'kn' ? 
            `ಈ ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ಈ ಕೆಳಗಿನ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ:

1. ರೋಗದ ಹೆಸರು: ಪತ್ತೆಯಾದ ರೋಗದ ನಿರ್ದಿಷ್ಟ ಹೆಸರು (ಅಥವಾ "ಆರೋಗ್ಯಕರ" ಯಾವುದೇ ರೋಗ ಇಲ್ಲದಿದ್ದರೆ)
2. ತೀವ್ರತೆ: ಕಡಿಮೆ, ಮಧ್ಯಮ, ಅಥವಾ ಹೆಚ್ಚಿನ
3. ವಿವರಣೆ: ರೋಗದ ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ ಮತ್ತು ಲಕ್ಷಣಗಳು
4. ಚಿಕಿತ್ಸೆ: ವಿವರವಾದ ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸುಗಳು (ಸಾವಯವ ಮತ್ತು ರಾಸಾಯನಿಕ ಎರಡೂ)
5. ತಡೆಗಟ್ಟುವಿಕೆ: ಭವಿಷ್ಯದ ಘಟನೆಗಳನ್ನು ತಡೆಯಲು ಸಲಹೆಗಳು

ದಯವಿಟ್ಟು ಕನ್ನಡದಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯಿಸಿ ಮತ್ತು ರೈತರಿಗೆ ಪ್ರಾಯೋಗಿಕ, ಕಾರ್ಯಸಾಧ್ಯವಾದ ಸಲಹೆಯನ್ನು ಒದಗಿಸಿ.` :
            `Analyze this crop image and provide the following information:

1. Disease Name: The specific name of the disease detected (or "Healthy" if no disease)
2. Severity: Low, Medium, or High
3. Description: A brief description of the disease and its symptoms
4. Treatment: Detailed treatment recommendations (both organic and chemical options)
5. Prevention: Tips to prevent future occurrences

Please respond in English and provide practical, actionable advice for farmers.`;

        // Make API request
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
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
                    temperature: 0.4,
                    topK: 32,
                    topP: 1,
                    maxOutputTokens: 2048,
                }
            })
        });

        if (!response.ok) {
            throw new Error('API request failed: ' + response.status);
        }

        const data = await response.json();
        const aiResponse = data.candidates[0].content.parts[0].text;
        
        // Parse AI response and display results
        displayResults(aiResponse);
        
    } catch (error) {
        console.error('AI Analysis Error:', error);
        document.getElementById('loadingSpinner').style.display = 'none';
        alert(translate('errorAnalyzing'));
    }
}

// Parse and display AI results
function displayResults(aiResponse) {
    // Hide loading spinner
    document.getElementById('loadingSpinner').style.display = 'none';
    
    // Show results panel
    document.getElementById('results').style.display = 'block';
    
    // Parse the AI response
    const result = parseAIResponse(aiResponse);
    
    // Display diagnosis
    const diagnosisEl = document.getElementById('diagnosisResult');
    diagnosisEl.innerHTML = `
        <h4>${result.diseaseName}</h4>
        <p>${result.description}</p>
    `;
    
    // Display severity
    const severityEl = document.getElementById('severityResult');
    const severityClass = result.severity.toLowerCase();
    const severityText = translate(`severity${result.severity}`);
    
    severityEl.innerHTML = `
        <div class="severity-fill severity-${severityClass}" style="width: ${result.severityPercent}%">
            ${severityText}
        </div>
    `;
    
    // Display treatment
    const treatmentEl = document.getElementById('treatmentResult');
    treatmentEl.innerHTML = formatListContent(result.treatment);
    
    // Display prevention
    const preventionEl = document.getElementById('preventionResult');
    preventionEl.innerHTML = formatListContent(result.prevention);
    
    // Draw AR overlays on the result image
    const image = document.getElementById('capturedImage');
    if (result.hasDisease) {
        const regions = window.cameraModule.generateMockRegions(image.naturalWidth, image.naturalHeight);
        window.cameraModule.drawDiseaseOverlays(regions);
    }
    
    // Store result for history
    window.currentResult = {
        imageData: capturedImageData,
        result: result,
        timestamp: new Date().toISOString()
    };
}

// Parse AI response text into structured data
function parseAIResponse(responseText) {
    // Default result structure
    const result = {
        diseaseName: 'Unknown',
        severity: 'Medium',
        severityPercent: 50,
        description: '',
        treatment: '',
        prevention: '',
        hasDisease: true
    };
    
    try {
        // Extract disease name
        const diseaseMatch = responseText.match(/(?:Disease Name|ರೋಗದ ಹೆಸರು)[:\s]+([^\n]+)/i);
        if (diseaseMatch) {
            result.diseaseName = diseaseMatch[1].trim();
            result.hasDisease = !result.diseaseName.toLowerCase().includes('healthy') && 
                               !result.diseaseName.toLowerCase().includes('ಆರೋಗ್ಯಕರ');
        }
        
        // Extract severity
        const severityMatch = responseText.match(/(?:Severity|ತೀವ್ರತೆ)[:\s]+([^\n]+)/i);
        if (severityMatch) {
            const sevText = severityMatch[1].toLowerCase();
            if (sevText.includes('low') || sevText.includes('ಕಡಿಮೆ')) {
                result.severity = 'Low';
                result.severityPercent = 30;
            } else if (sevText.includes('high') || sevText.includes('ಹೆಚ್ಚಿನ')) {
                result.severity = 'High';
                result.severityPercent = 85;
            } else {
                result.severity = 'Medium';
                result.severityPercent = 55;
            }
        }
        
        // Extract description
        const descMatch = responseText.match(/(?:Description|ವಿವರಣೆ)[:\s]+([^\n]+(?:\n(?!(?:\d+\.|[A-Za-z]+:|\*\*)).+)*)/i);
        if (descMatch) {
            result.description = descMatch[1].trim();
        }
        
        // Extract treatment
        const treatmentMatch = responseText.match(/(?:Treatment|ಚಿಕಿತ್ಸೆ)[:\s]+([\s\S]+?)(?=\n\d+\.|Prevention|ತಡೆಗಟ್ಟುವಿಕೆ|$)/i);
        if (treatmentMatch) {
            result.treatment = treatmentMatch[1].trim();
        }
        
        // Extract prevention
        const preventionMatch = responseText.match(/(?:Prevention|ತಡೆಗಟ್ಟುವಿಕೆ)[:\s]+([\s\S]+?)$/i);
        if (preventionMatch) {
            result.prevention = preventionMatch[1].trim();
        }
        
    } catch (error) {
        console.error('Error parsing AI response:', error);
    }
    
    return result;
}

// Format list content with proper HTML
function formatListContent(text) {
    if (!text) return '<p>No information available</p>';
    
    // Convert markdown-style lists to HTML
    let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Convert bullet points
    if (formatted.includes('*') || formatted.includes('-') || formatted.includes('•')) {
        const items = formatted.split('\n').filter(line => line.trim());
        formatted = '<ul>';
        items.forEach(item => {
            const cleaned = item.replace(/^[\*\-•]\s*/, '').trim();
            if (cleaned) {
                formatted += `<li>${cleaned}</li>`;
            }
        });
        formatted += '</ul>';
    } else if (formatted.includes('\n')) {
        // Convert multiple paragraphs
        const paragraphs = formatted.split('\n\n').filter(p => p.trim());
        formatted = paragraphs.map(p => `<p>${p.trim()}</p>`).join('');
    } else {
        formatted = `<p>${formatted}</p>`;
    }
    
    return formatted;
}

// Fallback analysis for offline/demo mode
function fallbackAnalysis() {
    const sampleResults = {
        en: {
            diseaseName: 'Late Blight (Phytophthora infestans)',
            severity: 'High',
            severityPercent: 85,
            description: 'Late blight is a serious disease affecting tomatoes and potatoes. It causes dark brown lesions on leaves, stems, and fruits, leading to rapid plant death if untreated.',
            treatment: `<ul>
                <li><strong>Immediate Action:</strong> Remove and destroy all infected plant parts</li>
                <li><strong>Organic:</strong> Apply copper-based fungicides (Bordeaux mixture) every 7-10 days</li>
                <li><strong>Chemical:</strong> Use systemic fungicides containing chlorothalonil or mancozeb</li>
                <li><strong>Cultural:</strong> Improve air circulation by proper spacing and pruning</li>
            </ul>`,
            prevention: `<ul>
                <li>Use disease-resistant varieties when possible</li>
                <li>Practice crop rotation (avoid planting tomatoes/potatoes in same area for 3 years)</li>
                <li>Water plants at the base, avoid wetting foliage</li>
                <li>Apply preventive fungicides during humid weather</li>
                <li>Remove volunteer plants and crop debris</li>
            </ul>`,
            hasDisease: true
        },
        kn: {
            diseaseName: 'ಲೇಟ್ ಬ್ಲೈಟ್ (ಫೈಟೊಫ್ಥೊರಾ ಇನ್ಫೆಸ್ಟಾನ್ಸ್)',
            severity: 'High',
            severityPercent: 85,
            description: 'ಲೇಟ್ ಬ್ಲೈಟ್ ಟೊಮೆಟೊ ಮತ್ತು ಆಲೂಗಡ್ಡೆಗಳನ್ನು ಬಾಧಿಸುವ ಗಂಭೀರ ರೋಗವಾಗಿದೆ. ಇದು ಎಲೆಗಳು, ಕಾಂಡಗಳು ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಗಾಢ ಕಂದು ಬಣ್ಣದ ಗಾಯಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.',
            treatment: `<ul>
                <li><strong>ತಕ್ಷಣದ ಕ್ರಮ:</strong> ಎಲ್ಲಾ ಸೋಂಕಿತ ಸಸ್ಯ ಭಾಗಗಳನ್ನು ತೆಗೆದು ನಾಶಪಡಿಸಿ</li>
                <li><strong>ಸಾವಯವ:</strong> ತಾಮ್ರ-ಆಧಾರಿತ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು (ಬೋರ್ಡೋ ಮಿಶ್ರಣ) ಪ್ರತಿ 7-10 ದಿನಗಳಿಗೊಮ್ಮೆ ಅನ್ವಯಿಸಿ</li>
                <li><strong>ರಾಸಾಯನಿಕ:</strong> ಕ್ಲೋರೊಥಾಲೋನಿಲ್ ಅಥವಾ ಮ್ಯಾಂಕೋಝೆಬ್ ಹೊಂದಿರುವ ವ್ಯವಸ್ಥಿತ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಬಳಸಿ</li>
                <li><strong>ಕೃಷಿ ಪದ್ಧತಿ:</strong> ಸರಿಯಾದ ಅಂತರ ಮತ್ತು ಕತ್ತರಿಸುವ ಮೂಲಕ ಗಾಳಿ ಪರಿಚಲನೆ ಸುಧಾರಿಸಿ</li>
            </ul>`,
            prevention: `<ul>
                <li>ಸಾಧ್ಯವಾದಾಗ ರೋಗ-ನಿರೋಧಕ ತಳಿಗಳನ್ನು ಬಳಸಿ</li>
                <li>ಬೆಳೆ ಸರದಿ ಅಭ್ಯಾಸ ಮಾಡಿ (3 ವರ್ಷಗಳವರೆಗೆ ಅದೇ ಪ್ರದೇಶದಲ್ಲಿ ಟೊಮೆಟೊ/ಆಲೂಗಡ್ಡೆ ನೆಡುವುದನ್ನು ತಪ್ಪಿಸಿ)</li>
                <li>ಸಸ್ಯಗಳ ತಳದಲ್ಲಿ ನೀರು ಹಾಕಿ, ಎಲೆಗಳನ್ನು ತೇವಗೊಳಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ</li>
                <li>ಆರ್ದ್ರ ಹವಾಮಾನದಲ್ಲಿ ತಡೆಗಟ್ಟುವ ಶಿಲೀಂಧ್ರನಾಶಕಗಳನ್ನು ಅನ್ವಯಿಸಿ</li>
                <li>ಸ್ವಯಂಸೇವಕ ಸಸ್ಯಗಳು ಮತ್ತು ಬೆಳೆ ಅವಶೇಷಗಳನ್ನು ತೆಗೆದುಹಾಕಿ</li>
            </ul>`,
            hasDisease: true
        }
    };
    
    setTimeout(() => {
        displayResults(JSON.stringify(sampleResults[currentLanguage]));
    }, 2000);
}

// Export functions
window.aiModule = {
    analyzeImage,
    fallbackAnalysis
};
