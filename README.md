# EduTrack Integrated System

A comprehensive educational tracking system with mobile app, React web interface, Node.js backend, Python face recognition microservice, and dedicated camera UI.

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Mobile App    │    │   React Web     │    │   Camera UI     │
│  (Existing)     │    │   (pandeyji)    │    │ (Port: 3001)    │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────┴───────────┐
                    │   Node.js Backend       │
                    │   (Port: 3000)          │
                    │   - Auth Routes         │
                    │   - Web Routes          │
                    │   - Face Recognition    │
                    └─────────────┬───────────┘
                                  │
                    ┌─────────────┴───────────┐
                    │ Python Face Recognition │
                    │    Microservice         │
                    │    (Port: 5000)         │
                    └─────────────────────────┘
```

## Project Structure

```
Edutrack_web/
├── EduTrack_Backend/           # Node.js Backend Server
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   └── webController.js    # React web features
│   ├── models/
│   │   ├── Student.js          # Student model
│   │   ├── Faculty.js          # Faculty model
│   │   ├── WebNotification.js  # Web notifications
│   │   ├── WebResource.js      # Web resources
│   │   ├── WebMessage.js       # Web messaging
│   │   ├── WebGoal.js          # Web goals
│   │   └── WebSchedule.js      # Web scheduling
│   ├── routes/
│   │   ├── auth.js             # Auth routes
│   │   └── web.js              # Web-specific routes
│   ├── middleware/
│   │   └── auth.js             # Authentication middleware
│   ├── server.js               # Main server file
│   └── package.json
├── pandeyji/                   # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   └── Login.jsx       # Updated login component
│   │   ├── services/
│   │   │   └── api.js          # API service layer
│   │   └── ...
│   └── package.json
├── camera-ui/                  # Standalone Camera Interface
│   ├── public/
│   │   ├── index.html          # Camera UI interface
│   │   ├── styles.css          # UI styling
│   │   └── script.js           # Camera functionality
│   ├── server.js               # Camera server
│   └── package.json
└── README.md                   # This file
```

## Features

### Mobile App (Existing)
- Student/Faculty authentication
- Face recognition for attendance
- Educational tracking features

### React Web Interface
- Faculty dashboard
- Student management
- Notifications system
- Resource management
- Messaging system
- Goal tracking
- Schedule management

### Camera UI
- Live camera feed
- Face capture and recognition
- Real-time recognition results
- Student information display
- Activity logging

### Backend Services
- Unified authentication system
- Face recognition integration
- Web-specific API endpoints
- Real-time communication support

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB
- Camera/Webcam for face recognition

## Installation & Setup

### 1. Backend Setup

```bash
cd EduTrack_Backend
npm install
```

Create `.env` file:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/edutrack
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
PYTHON_SERVICE_URL=http://localhost:5000
```

### 2. React Frontend Setup

```bash
cd pandeyji
npm install
```

### 3. Camera UI Setup

```bash
cd camera-ui
npm install
```

### 4. Python Face Recognition Service

Ensure your Python face recognition microservice is running on port 5000.

Expected API endpoints:
- `POST /register` - Register face with student ID
- `POST /recognize` - Recognize face from image

## Running the System

### Start all services in the following order:

#### 1. Start MongoDB
```bash
mongod
```

#### 2. Start Python Face Recognition Service
```bash
# Navigate to your Python service directory
python app.py  # or your main Python file
```

#### 3. Start Node.js Backend
```bash
cd EduTrack_Backend
npm start
# Backend will run on http://localhost:3000
```

#### 4. Start React Frontend
```bash
cd pandeyji
npm run dev
# React app will run on http://localhost:5173
```

#### 5. Start Camera UI
```bash
cd camera-ui
npm start
# Camera UI will run on http://localhost:3001
```

## Usage

### For Faculty (React Web Interface)
1. Open http://localhost:5173
2. Register/Login as faculty
3. Access dashboard and management features

### For Students (Mobile App)
1. Use existing mobile app
2. Register with face recognition
3. Use for attendance and tracking

### For Face Recognition (Camera UI)
1. Open http://localhost:3001
2. Start camera
3. Capture faces for recognition
4. View recognition results and student info

## API Endpoints

### Authentication
- `POST /api/auth/register/student` - Student registration
- `POST /api/auth/register/faculty` - Faculty registration
- `POST /api/auth/login` - Login
- `GET /api/auth/verify` - Token verification

### Face Recognition
- `POST /api/auth/recognize-face` - Face recognition
- `GET /api/auth/student/:studentId` - Get student info

### Web Features
- `GET /api/web/dashboard` - Dashboard data
- `GET /api/web/profile` - User profile
- `POST /api/web/notifications` - Create notification
- `GET /api/web/notifications` - Get notifications
- And more...

## Development

### Adding New Features

1. **Backend**: Add controllers in `controllers/`, routes in `routes/`, models in `models/`
2. **React**: Add components in `src/components/`, pages in `src/pages/`
3. **Camera UI**: Modify `public/script.js` for new camera features

### Database Models

- **Student**: Basic student information + face embeddings
- **Faculty**: Faculty information + authentication
- **WebNotification**: Notifications for React frontend
- **WebResource**: Educational resources
- **WebMessage**: Messaging system
- **WebGoal**: Goal tracking
- **WebSchedule**: Schedule management

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure all origins are configured in backend CORS settings
2. **Camera Access**: Grant camera permissions in browser
3. **Face Recognition Fails**: Check Python service is running on port 5000
4. **Database Connection**: Ensure MongoDB is running
5. **Port Conflicts**: Check if ports 3000, 3001, 5000, 5173 are available

### Logs

- Backend logs: Check console output from Node.js server
- Camera UI logs: Check browser console and camera UI activity logs
- React logs: Check browser console

## Security Considerations

- JWT tokens for authentication
- Password hashing with bcrypt
- Face embeddings stored securely
- CORS configured for specific origins
- Input validation on all endpoints

## Contributing

1. Follow existing code structure
2. Add proper error handling
3. Update documentation
4. Test all components together
5. Ensure mobile app compatibility

## License

MIT License - See LICENSE file for details