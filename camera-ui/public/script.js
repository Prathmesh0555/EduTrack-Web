class CameraUI {
    constructor() {
        this.video = document.getElementById('videoElement');
        this.canvas = document.getElementById('captureCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.stream = null;
        this.socket = io();
        
        this.initializeElements();
        this.setupEventListeners();
        this.setupSocketListeners();
        this.updateStatus('Ready', 'connected');
    }

    initializeElements() {
        this.startBtn = document.getElementById('startCamera');
        this.stopBtn = document.getElementById('stopCamera');
        this.captureBtn = document.getElementById('captureBtn');
        this.statusDot = document.getElementById('statusDot');
        this.statusText = document.getElementById('statusText');
        this.resultsContainer = document.getElementById('resultsContainer');
        this.noResults = document.getElementById('noResults');
        this.studentInfo = document.getElementById('studentInfo');
        this.logsContainer = document.getElementById('logsContainer');
    }

    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startCamera());
        this.stopBtn.addEventListener('click', () => this.stopCamera());
        this.captureBtn.addEventListener('click', () => this.captureAndRecognize());
    }

    setupSocketListeners() {
        this.socket.on('connect', () => {
            this.addLog('Connected to server', 'success');
            this.updateStatus('Connected', 'connected');
        });

        this.socket.on('disconnect', () => {
            this.addLog('Disconnected from server', 'error');
            this.updateStatus('Disconnected', 'error');
        });

        this.socket.on('face-recognized', (data) => {
            this.handleRecognitionResult(data);
        });
    }

    async startCamera() {
        try {
            this.updateStatus('Starting camera...', 'loading');
            this.addLog('Requesting camera access...');

            const constraints = {
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                    facingMode: 'user'
                }
            };

            this.stream = await navigator.mediaDevices.getUserMedia(constraints);
            this.video.srcObject = this.stream;

            this.video.onloadedmetadata = () => {
                this.canvas.width = this.video.videoWidth;
                this.canvas.height = this.video.videoHeight;
            };

            this.startBtn.disabled = true;
            this.stopBtn.disabled = false;
            this.captureBtn.disabled = false;

            this.updateStatus('Camera active', 'connected');
            this.addLog('Camera started successfully', 'success');

        } catch (error) {
            console.error('Error starting camera:', error);
            this.updateStatus('Camera error', 'error');
            this.addLog(`Camera error: ${error.message}`, 'error');
        }
    }

    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
            this.video.srcObject = null;
        }

        this.startBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.captureBtn.disabled = true;

        this.updateStatus('Camera stopped', 'connected');
        this.addLog('Camera stopped');
    }

    async captureAndRecognize() {
        if (!this.stream) {
            this.addLog('No camera stream available', 'error');
            return;
        }

        try {
            this.updateStatus('Capturing image...', 'loading');
            this.addLog('Capturing image for recognition...');

            // Draw current video frame to canvas
            this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
            
            // Convert canvas to blob
            const blob = await new Promise(resolve => {
                this.canvas.toBlob(resolve, 'image/jpeg', 0.8);
            });

            // Create form data
            const formData = new FormData();
            formData.append('image', blob, 'capture.jpg');

            this.updateStatus('Recognizing face...', 'loading');
            this.addLog('Sending image for face recognition...');

            // Send to recognition endpoint
            const response = await fetch('/api/recognize-face', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();
            
            if (response.ok) {
                this.handleRecognitionResult(result);
                this.updateStatus('Recognition complete', 'connected');
            } else {
                throw new Error(result.error || 'Recognition failed');
            }

        } catch (error) {
            console.error('Recognition error:', error);
            this.updateStatus('Recognition failed', 'error');
            this.addLog(`Recognition error: ${error.message}`, 'error');
            this.showErrorResult(error.message);
        }
    }

    handleRecognitionResult(result) {
        this.addLog(`Recognition result: ${result.success ? 'Success' : 'Failed'}`);
        
        if (result.success && result.student) {
            this.showSuccessResult(result);
            this.displayStudentInfo(result.student);
        } else {
            this.showErrorResult(result.message || 'Face not recognized');
        }
    }

    showSuccessResult(result) {
        this.noResults.style.display = 'none';
        
        const resultElement = document.createElement('div');
        resultElement.className = 'success-result';
        resultElement.innerHTML = `
            <div class="result-header">
                <span class="result-icon">✅</span>
                <span class="result-title">Face Recognized Successfully</span>
            </div>
            <div class="result-message">
                Student: ${result.student.name}<br>
                ID: ${result.student.studentId}<br>
                Confidence: ${result.confidence || 'High'}
            </div>
        `;

        // Remove previous results
        const existingResults = this.resultsContainer.querySelectorAll('.success-result, .error-result');
        existingResults.forEach(el => el.remove());

        this.resultsContainer.appendChild(resultElement);
    }

    showErrorResult(message) {
        this.noResults.style.display = 'none';
        
        const resultElement = document.createElement('div');
        resultElement.className = 'error-result';
        resultElement.innerHTML = `
            <div class="result-header">
                <span class="result-icon">❌</span>
                <span class="result-title">Recognition Failed</span>
            </div>
            <div class="result-message">${message}</div>
        `;

        // Remove previous results
        const existingResults = this.resultsContainer.querySelectorAll('.success-result, .error-result');
        existingResults.forEach(el => el.remove());

        this.resultsContainer.appendChild(resultElement);
        
        // Hide student info
        this.studentInfo.style.display = 'none';
    }

    async displayStudentInfo(student) {
        try {
            // Fetch additional student details if needed
            const response = await fetch(`/api/student/${student.studentId}`);
            let studentData = student;
            
            if (response.ok) {
                const additionalData = await response.json();
                studentData = { ...student, ...additionalData };
            }

            // Update student info display
            document.getElementById('studentName').textContent = studentData.name || 'N/A';
            document.getElementById('studentId').textContent = studentData.studentId || 'N/A';
            document.getElementById('studentEmail').textContent = studentData.email || 'N/A';
            document.getElementById('studentDepartment').textContent = studentData.department || 'N/A';
            document.getElementById('studentGender').textContent = studentData.gender || 'N/A';

            this.studentInfo.style.display = 'block';
            
        } catch (error) {
            console.error('Error fetching student details:', error);
            this.addLog('Failed to fetch student details', 'error');
        }
    }

    updateStatus(text, type = 'loading') {
        this.statusText.textContent = text;
        this.statusDot.className = `status-dot ${type}`;
    }

    addLog(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        
        const typePrefix = type === 'success' ? '[SUCCESS]' : 
                          type === 'error' ? '[ERROR]' : 
                          '[INFO]';
        
        logEntry.innerHTML = `
            <span class="timestamp">${timestamp} ${typePrefix}</span>
            <span class="message">${message}</span>
        `;

        this.logsContainer.appendChild(logEntry);
        this.logsContainer.scrollTop = this.logsContainer.scrollHeight;

        // Keep only last 50 log entries
        const logEntries = this.logsContainer.querySelectorAll('.log-entry');
        if (logEntries.length > 50) {
            logEntries[0].remove();
        }
    }
}

// Initialize the camera UI when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CameraUI();
});