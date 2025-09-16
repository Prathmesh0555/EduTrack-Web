const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const axios = require('axios');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:5173", "http://localhost:3001"],
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:5173", "http://localhost:3001"]
}));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Configure multer for image uploads
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Backend API URL
const BACKEND_URL = 'http://localhost:3000';

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Face recognition endpoint
app.post('/api/recognize-face', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided' });
    }

    // Convert buffer to base64
    const imageBase64 = req.file.buffer.toString('base64');
    
    // Send to Python face recognition service via backend
    const response = await axios.post(`${BACKEND_URL}/api/auth/recognize-face`, {
      image: imageBase64
    });

    const result = response.data;
    
    // Emit recognition result to connected clients
    io.emit('face-recognized', result);
    
    res.json(result);
  } catch (error) {
    console.error('Face recognition error:', error);
    const errorMessage = error.response?.data?.error || 'Face recognition failed';
    res.status(500).json({ error: errorMessage });
  }
});

// Get student info endpoint
app.get('/api/student/:studentId', async (req, res) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/api/auth/student/${req.params.studentId}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching student info:', error);
    res.status(500).json({ error: 'Failed to fetch student information' });
  }
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  // Handle camera stream events
  socket.on('camera-frame', (data) => {
    // Broadcast camera frame to other connected clients if needed
    socket.broadcast.emit('camera-frame', data);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Camera UI Server running on http://localhost:${PORT}`);
});