// Camera and AR functionality for GrowSmart
let videoStream = null;
let currentCamera = 'environment'; // 'user' or 'environment'
let capturedImageData = null;

// Initialize camera when modal opens
async function initializeCamera() {
    const video = document.getElementById('cameraFeed');
    const arOverlay = document.getElementById('arOverlay');
    
    try {
        // Stop existing stream if any
        if (videoStream) {
            videoStream.getTracks().forEach(track => track.stop());
        }
        
        // Request camera access
        const constraints = {
            video: {
                facingMode: currentCamera,
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            }
        };
        
        videoStream = await navigator.mediaDevices.getUserMedia(constraints);
        video.srcObject = videoStream;
        
        // Set up AR overlay canvas to match video dimensions
        video.addEventListener('loadedmetadata', () => {
            arOverlay.width = video.videoWidth;
            arOverlay.height = video.videoHeight;
            startAROverlay();
        });
        
    } catch (error) {
        console.error('Camera error:', error);
        alert(translate('cameraPermissionDenied'));
    }
}

// Start AR overlay animation
function startAROverlay() {
    const canvas = document.getElementById('arOverlay');
    const ctx = canvas.getContext('2d');
    
    function animate() {
        if (!videoStream) return;
        
        // Clear previous frame
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw scanning line effect
        const time = Date.now() / 1000;
        const scanY = (Math.sin(time * 2) * 0.5 + 0.5) * canvas.height;
        
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.8)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(canvas.width, scanY);
        ctx.stroke();
        
        // Draw corner markers
        const cornerSize = 50;
        const margin = canvas.width * 0.1;
        
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.9)';
        ctx.lineWidth = 4;
        
        // Top-left
        ctx.beginPath();
        ctx.moveTo(margin + cornerSize, margin);
        ctx.lineTo(margin, margin);
        ctx.lineTo(margin, margin + cornerSize);
        ctx.stroke();
        
        // Top-right
        ctx.beginPath();
        ctx.moveTo(canvas.width - margin - cornerSize, margin);
        ctx.lineTo(canvas.width - margin, margin);
        ctx.lineTo(canvas.width - margin, margin + cornerSize);
        ctx.stroke();
        
        // Bottom-left
        ctx.beginPath();
        ctx.moveTo(margin, canvas.height - margin - cornerSize);
        ctx.lineTo(margin, canvas.height - margin);
        ctx.lineTo(margin + cornerSize, canvas.height - margin);
        ctx.stroke();
        
        // Bottom-right
        ctx.beginPath();
        ctx.moveTo(canvas.width - margin - cornerSize, canvas.height - margin);
        ctx.lineTo(canvas.width - margin, canvas.height - margin);
        ctx.lineTo(canvas.width - margin, canvas.height - margin - cornerSize);
        ctx.stroke();
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Capture image from video
function captureImage() {
    const video = document.getElementById('cameraFeed');
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);
    
    // Convert to data URL
    capturedImageData = canvas.toDataURL('image/jpeg', 0.9);
    return capturedImageData;
}

// Switch between front and back camera
async function switchCamera() {
    currentCamera = currentCamera === 'environment' ? 'user' : 'environment';
    await initializeCamera();
}

// Stop camera stream
function stopCamera() {
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }
}

// Handle file upload
function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        capturedImageData = e.target.result;
        processImage(capturedImageData);
    };
    reader.readAsDataURL(file);
}

// Process captured/uploaded image
async function processImage(imageData) {
    // Stop camera
    stopCamera();
    
    // Switch to analysis view
    document.getElementById('cameraView').style.display = 'none';
    document.getElementById('analysisView').style.display = 'block';
    
    // Show captured image
    const capturedImage = document.getElementById('capturedImage');
    capturedImage.src = imageData;
    
    // Show loading
    document.getElementById('loadingSpinner').style.display = 'block';
    document.getElementById('results').style.display = 'none';
    
    // Set up result overlay canvas
    capturedImage.onload = () => {
        const overlay = document.getElementById('resultOverlay');
        overlay.width = capturedImage.width;
        overlay.height = capturedImage.height;
        
        // Analyze image with AI
        analyzeImage(imageData);
    };
}

// Draw AR overlays on result image
function drawDiseaseOverlays(detectedRegions) {
    const canvas = document.getElementById('resultOverlay');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (!detectedRegions || detectedRegions.length === 0) return;
    
    detectedRegions.forEach((region, index) => {
        // Draw semi-transparent highlight
        ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
        ctx.fillRect(region.x, region.y, region.width, region.height);
        
        // Draw border
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.strokeRect(region.x, region.y, region.width, region.height);
        
        // Draw label
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 16px Poppins';
        ctx.fillText(`Affected Area ${index + 1}`, region.x, region.y - 5);
        
        // Draw pulsing animation marker
        const centerX = region.x + region.width / 2;
        const centerY = region.y + region.height / 2;
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// Generate mock affected regions for demonstration
// In production, this would come from AI analysis
function generateMockRegions(imageWidth, imageHeight) {
    const regions = [];
    const numRegions = Math.floor(Math.random() * 2) + 1; // 1-2 regions
    
    for (let i = 0; i < numRegions; i++) {
        regions.push({
            x: Math.random() * imageWidth * 0.5,
            y: Math.random() * imageHeight * 0.5,
            width: imageWidth * (0.15 + Math.random() * 0.15),
            height: imageHeight * (0.15 + Math.random() * 0.15)
        });
    }
    
    return regions;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Capture button
    const captureBtn = document.getElementById('captureBtn');
    if (captureBtn) {
        captureBtn.addEventListener('click', () => {
            const imageData = captureImage();
            processImage(imageData);
        });
    }
    
    // Switch camera button
    const switchCameraBtn = document.getElementById('switchCamera');
    if (switchCameraBtn) {
        switchCameraBtn.addEventListener('click', switchCamera);
    }
    
    // Image upload
    const imageUpload = document.getElementById('imageUpload');
    if (imageUpload) {
        imageUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleImageUpload(file);
            }
        });
    }
});

// Export functions for use in other modules
window.cameraModule = {
    initializeCamera,
    stopCamera,
    captureImage,
    switchCamera,
    processImage,
    drawDiseaseOverlays,
    generateMockRegions
};
