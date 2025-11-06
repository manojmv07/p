// Analytics Dashboard and PDF Export for GrowSmart

// Analytics Manager
class AnalyticsManager {
    constructor() {
        this.data = this.loadAnalyticsData();
    }

    // Load analytics data from localStorage
    loadAnalyticsData() {
        const saved = localStorage.getItem('growsmart_analytics');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return this.getDefaultData();
            }
        }
        return this.getDefaultData();
    }

    // Get default analytics structure
    getDefaultData() {
        return {
            totalScans: 0,
            diseasesDetected: {},
            cropsScanned: {},
            severityDistribution: { Low: 0, Medium: 0, High: 0, Critical: 0 },
            scansByDate: {},
            treatmentTypes: { Organic: 0, Chemical: 0, Both: 0 },
            avgConfidence: [],
            pestsDetected: {},
            soilAnalyses: 0,
            weatherAlerts: 0
        };
    }

    // Save analytics data
    saveData() {
        localStorage.setItem('growsmart_analytics', JSON.stringify(this.data));
    }

    // Record a diagnosis
    recordDiagnosis(result) {
        this.data.totalScans++;

        // Record disease
        if (result.diseaseName) {
            this.data.diseasesDetected[result.diseaseName] = 
                (this.data.diseasesDetected[result.diseaseName] || 0) + 1;
        }

        // Record crop type
        if (result.cropType) {
            this.data.cropsScanned[result.cropType] = 
                (this.data.cropsScanned[result.cropType] || 0) + 1;
        }

        // Record severity
        if (result.severity) {
            this.data.severityDistribution[result.severity]++;
        }

        // Record by date
        const today = new Date().toLocaleDateString();
        this.data.scansByDate[today] = (this.data.scansByDate[today] || 0) + 1;

        // Record confidence
        if (result.confidence) {
            this.data.avgConfidence.push(parseFloat(result.confidence));
        }

        this.saveData();
    }

    // Record pest detection
    recordPest(pestName) {
        this.data.pestsDetected[pestName] = 
            (this.data.pestsDetected[pestName] || 0) + 1;
        this.saveData();
    }

    // Record soil analysis
    recordSoilAnalysis() {
        this.data.soilAnalyses++;
        this.saveData();
    }

    // Get statistics
    getStatistics() {
        const avgConf = this.data.avgConfidence.length > 0 ?
            (this.data.avgConfidence.reduce((a, b) => a + b, 0) / this.data.avgConfidence.length).toFixed(1) : 0;

        return {
            totalScans: this.data.totalScans,
            uniqueDiseases: Object.keys(this.data.diseasesDetected).length,
            uniqueCrops: Object.keys(this.data.cropsScanned).length,
            avgConfidence: avgConf,
            topDisease: this.getTopItem(this.data.diseasesDetected),
            topCrop: this.getTopItem(this.data.cropsScanned),
            severityDistribution: this.data.severityDistribution,
            recentActivity: this.getRecentActivity(),
            healthScore: this.calculateHealthScore()
        };
    }

    // Get top item from object
    getTopItem(obj) {
        const entries = Object.entries(obj);
        if (entries.length === 0) return 'N/A';
        return entries.sort((a, b) => b[1] - a[1])[0][0];
    }

    // Get recent activity (last 7 days)
    getRecentActivity() {
        const last7Days = {};
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toLocaleDateString();
            last7Days[dateStr] = this.data.scansByDate[dateStr] || 0;
        }

        return last7Days;
    }

    // Calculate overall crop health score
    calculateHealthScore() {
        if (this.data.totalScans === 0) return 100;

        const { Low, Medium, High, Critical } = this.data.severityDistribution;
        const total = Low + Medium + High + Critical;

        if (total === 0) return 100;

        const weightedScore = (Low * 90 + Medium * 70 + High * 40 + Critical * 10) / total;
        return Math.round(weightedScore);
    }

    // Generate trends
    getTrends() {
        const activity = this.getRecentActivity();
        const values = Object.values(activity);
        
        if (values.length < 2) return 'stable';

        const recent = values.slice(-3).reduce((a, b) => a + b, 0);
        const previous = values.slice(0, -3).reduce((a, b) => a + b, 0);

        if (recent > previous * 1.2) return 'increasing';
        if (recent < previous * 0.8) return 'decreasing';
        return 'stable';
    }
}

// PDF Export Manager
class PDFExporter {
    constructor() {
        this.jsPDFLoaded = false;
    }

    // Load jsPDF library dynamically
    async loadJSPDF() {
        if (this.jsPDFLoaded) return true;

        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
            script.onload = () => {
                this.jsPDFLoaded = true;
                resolve(true);
            };
            document.head.appendChild(script);
        });
    }

    // Export diagnosis report to PDF
    async exportDiagnosisReport(result, imageData) {
        await this.loadJSPDF();
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Add title
        doc.setFontSize(20);
        doc.setTextColor(16, 185, 129);
        doc.text('GrowSmart Diagnosis Report', 20, 20);

        // Add date
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Date: ${new Date().toLocaleString()}`, 20, 30);

        // Add image
        if (imageData) {
            doc.addImage(imageData, 'JPEG', 20, 40, 80, 60);
        }

        // Add results
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text('Diagnosis Results', 20, 110);

        doc.setFontSize(11);
        const yStart = 120;
        let y = yStart;

        // Disease name
        doc.setFont(undefined, 'bold');
        doc.text('Disease:', 20, y);
        doc.setFont(undefined, 'normal');
        doc.text(result.diseaseName || 'Unknown', 60, y);
        y += 10;

        // Severity
        doc.setFont(undefined, 'bold');
        doc.text('Severity:', 20, y);
        doc.setFont(undefined, 'normal');
        doc.text(result.severity || 'Unknown', 60, y);
        y += 10;

        // Confidence
        if (result.confidence) {
            doc.setFont(undefined, 'bold');
            doc.text('Confidence:', 20, y);
            doc.setFont(undefined, 'normal');
            doc.text(result.confidence, 60, y);
            y += 10;
        }

        // Description
        if (result.description) {
            y += 5;
            doc.setFont(undefined, 'bold');
            doc.text('Description:', 20, y);
            y += 7;
            doc.setFont(undefined, 'normal');
            const descLines = doc.splitTextToSize(result.description, 170);
            doc.text(descLines, 20, y);
            y += descLines.length * 5 + 5;
        }

        // Treatment (new page if needed)
        if (y > 250) {
            doc.addPage();
            y = 20;
        }

        if (result.treatment || result.immediateTreatment) {
            doc.setFont(undefined, 'bold');
            doc.text('Treatment Recommendations:', 20, y);
            y += 7;
            doc.setFont(undefined, 'normal');
            const treatment = result.treatment || result.immediateTreatment || '';
            const treatLines = doc.splitTextToSize(this.stripHTML(treatment), 170);
            doc.text(treatLines, 20, y);
            y += treatLines.length * 5 + 5;
        }

        // Prevention
        if (result.prevention) {
            if (y > 250) {
                doc.addPage();
                y = 20;
            }
            doc.setFont(undefined, 'bold');
            doc.text('Prevention Tips:', 20, y);
            y += 7;
            doc.setFont(undefined, 'normal');
            const prevLines = doc.splitTextToSize(this.stripHTML(result.prevention), 170);
            doc.text(prevLines, 20, y);
        }

        // Add footer
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.text(`Generated by GrowSmart - Page ${i} of ${pageCount}`, 20, 290);
            doc.text('https://growsmart.app', 150, 290);
        }

        // Save PDF
        const filename = `GrowSmart_${result.diseaseName}_${new Date().getTime()}.pdf`;
        doc.save(filename);
    }

    // Export analytics report
    async exportAnalyticsReport(stats) {
        await this.loadJSPDF();
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Title
        doc.setFontSize(20);
        doc.setTextColor(16, 185, 129);
        doc.text('GrowSmart Analytics Report', 20, 20);

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);

        // Summary statistics
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text('Summary Statistics', 20, 45);

        doc.setFontSize(11);
        let y = 55;

        const summaryItems = [
            ['Total Scans:', stats.totalScans],
            ['Unique Diseases:', stats.uniqueDiseases],
            ['Unique Crops:', stats.uniqueCrops],
            ['Average Confidence:', `${stats.avgConfidence}%`],
            ['Health Score:', `${stats.healthScore}/100`],
            ['Most Common Disease:', stats.topDisease],
            ['Most Scanned Crop:', stats.topCrop]
        ];

        summaryItems.forEach(([label, value]) => {
            doc.setFont(undefined, 'bold');
            doc.text(label, 20, y);
            doc.setFont(undefined, 'normal');
            doc.text(String(value), 100, y);
            y += 8;
        });

        // Severity Distribution
        y += 10;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Severity Distribution', 20, y);
        y += 10;

        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        Object.entries(stats.severityDistribution).forEach(([level, count]) => {
            doc.text(`${level}: ${count}`, 30, y);
            y += 7;
        });

        // Recent Activity
        y += 10;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Recent Activity (Last 7 Days)', 20, y);
        y += 10;

        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        Object.entries(stats.recentActivity).forEach(([date, scans]) => {
            doc.text(`${date}: ${scans} scans`, 30, y);
            y += 7;
        });

        // Save
        doc.save(`GrowSmart_Analytics_${new Date().getTime()}.pdf`);
    }

    // Strip HTML tags
    stripHTML(html) {
        const tmp = document.createElement('DIV');
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || '';
    }
}

// Initialize managers
const analyticsManager = new AnalyticsManager();
const pdfExporter = new PDFExporter();

// Export
window.analyticsManager = analyticsManager;
window.pdfExporter = pdfExporter;
