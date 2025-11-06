// Voice Commands for GrowSmart
// Allows hands-free operation for farmers

class VoiceAssistant {
    constructor() {
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.isListening = false;
        this.language = 'en-US';
        this.commands = this.initializeCommands();
        this.initializeSpeechRecognition();
    }

    // Initialize speech recognition
    initializeSpeechRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript.toLowerCase();
                console.log('Voice command:', transcript);
                this.processCommand(transcript);
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.isListening = false;
            };

            this.recognition.onend = () => {
                this.isListening = false;
            };
        }
    }

    // Initialize voice commands
    initializeCommands() {
        return {
            en: {
                'start diagnosis': () => startDiagnosis(),
                'scan crop': () => startDiagnosis(),
                'take picture': () => document.getElementById('captureBtn')?.click(),
                'capture': () => document.getElementById('captureBtn')?.click(),
                'switch camera': () => document.getElementById('switchCamera')?.click(),
                'show history': () => showHistory(),
                'view history': () => showHistory(),
                'change language': () => this.switchLanguage(),
                'switch to kannada': () => setLanguage('kn'),
                'switch to english': () => setLanguage('en'),
                'help': () => this.showHelp(),
                'go home': () => window.location.href = '#home',
                'show weather': () => this.showWeather(),
                'close': () => closeDiagnosis(),
                'back': () => showCamera()
            },
            kn: {
                'ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ': () => startDiagnosis(),
                'ಚಿತ್ರ ತೆಗೆಯಿರಿ': () => document.getElementById('captureBtn')?.click(),
                'ಇತಿಹಾಸ ತೋರಿಸಿ': () => showHistory(),
                'ಭಾಷೆ ಬದಲಾಯಿಸಿ': () => this.switchLanguage(),
                'ಸಹಾಯ': () => this.showHelp(),
                'ಮನೆಗೆ ಹೋಗಿ': () => window.location.href = '#home',
                'ಹವಾಮಾನ ತೋರಿಸಿ': () => this.showWeather(),
                'ಮುಚ್ಚಿ': () => closeDiagnosis()
            }
        };
    }

    // Start listening
    startListening() {
        if (!this.recognition) {
            this.speak('Voice commands not supported on this device');
            return;
        }

        this.language = currentLanguage === 'kn' ? 'kn-IN' : 'en-US';
        this.recognition.lang = this.language;
        this.isListening = true;
        this.recognition.start();
        this.speak('Listening...');
    }

    // Stop listening
    stopListening() {
        if (this.recognition) {
            this.recognition.stop();
            this.isListening = false;
        }
    }

    // Process voice command
    processCommand(transcript) {
        const commands = this.commands[currentLanguage];
        let commandExecuted = false;

        for (const [command, action] of Object.entries(commands)) {
            if (transcript.includes(command)) {
                action();
                this.speak(`Executing: ${command}`);
                commandExecuted = true;
                break;
            }
        }

        if (!commandExecuted) {
            this.speak('Command not recognized. Say "help" for available commands.');
        }
    }

    // Text to speech
    speak(text, lang = null) {
        if (!this.synthesis) return;

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang || this.language;
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        this.synthesis.speak(utterance);
    }

    // Show help
    showHelp() {
        const commands = currentLanguage === 'kn' ? [
            'ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ',
            'ಚಿತ್ರ ತೆಗೆಯಿರಿ',
            'ಇತಿಹಾಸ ತೋರಿಸಿ',
            'ಭಾಷೆ ಬದಲಾಯಿಸಿ',
            'ಹವಾಮಾನ ತೋರಿಸಿ'
        ] : [
            'Start diagnosis',
            'Take picture',
            'Show history',
            'Change language',
            'Show weather',
            'Switch camera',
            'Help',
            'Close'
        ];

        const helpText = currentLanguage === 'kn' ?
            `ಲಭ್ಯವಿರುವ ಆಜ್ಞೆಗಳು: ${commands.join(', ')}` :
            `Available commands: ${commands.join(', ')}`;

        alert(helpText);
        this.speak(helpText);
    }

    // Switch language
    switchLanguage() {
        const newLang = currentLanguage === 'en' ? 'kn' : 'en';
        setLanguage(newLang);
        this.speak(currentLanguage === 'kn' ? 'ಭಾಷೆ ಬದಲಾಯಿಸಲಾಗಿದೆ' : 'Language changed');
    }

    // Show weather
    async showWeather() {
        this.speak('Fetching weather information...');
        // This will be implemented in the UI
        if (typeof showWeatherPanel === 'function') {
            showWeatherPanel();
        }
    }

    // Announce diagnosis results
    announceDiagnosisResults(result) {
        if (!result) return;

        const announcement = currentLanguage === 'kn' ?
            `ರೋಗ ಪತ್ತೆಯಾಗಿದೆ: ${result.diseaseName}. ತೀವ್ರತೆ: ${result.severity}` :
            `Disease detected: ${result.diseaseName}. Severity: ${result.severity}`;

        this.speak(announcement);
    }

    // Voice-guided tutorial
    startTutorial() {
        const steps = currentLanguage === 'kn' ? [
            'ಗ್ರೋಸ್ಮಾರ್ಟ್ ಗೆ ಸ್ವಾಗತ',
            'ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಲು ಹಸಿರು ಬಟನ್ ಒತ್ತಿ',
            'ಕ್ಯಾಮರಾವನ್ನು ಪೀಡಿತ ಸಸ್ಯದ ಮೇಲೆ ತೋರಿಸಿ',
            'ಚಿತ್ರ ತೆಗೆಯಲು ಕ್ಯಾಮರಾ ಬಟನ್ ಒತ್ತಿ',
            'AI ವಿಶ್ಲೇಷಣೆ ಕಾಯಿರಿ',
            'ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಶಿಫಾರಸುಗಳನ್ನು ವೀಕ್ಷಿಸಿ'
        ] : [
            'Welcome to GrowSmart',
            'Press the green button to start diagnosis',
            'Point the camera at the affected plant',
            'Press the camera button to capture',
            'Wait for AI analysis',
            'View results and recommendations'
        ];

        let index = 0;
        const speakNext = () => {
            if (index < steps.length) {
                this.speak(steps[index]);
                index++;
                setTimeout(speakNext, 3000);
            }
        };

        speakNext();
    }
}

// Initialize voice assistant
const voiceAssistant = new VoiceAssistant();

// Export
window.voiceAssistant = voiceAssistant;
