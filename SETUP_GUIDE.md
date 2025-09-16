# EduTrack System - Complete Setup Guide

## Quick Start Commands

### Terminal 1 - Backend Server
```bash
cd "C:/Users/Prathamesh/OneDrive/Desktop/Edutrack_ web/EduTrack_Backend"
npm install
npm start
```

### Terminal 2 - React Frontend
```bash
cd "C:/Users/Prathamesh/OneDrive/Desktop/Edutrack_ web/pandeyji"
npm install
npm run dev
```

### Terminal 3 - Camera UI
```bash
cd "C:/Users/Prathamesh/OneDrive/Desktop/Edutrack_ web/camera-ui"
npm install
npm start
```

### Terminal 4 - Python Face Recognition (if not running)
```bash
# Navigate to your Python face recognition service
python app.py
```

## Detailed Setup Instructions

### Step 1: Environment Setup

1. **Create Backend Environment File**
   ```bash
   cd EduTrack_Backend
   ```
   
   Create `.env` file with:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/edutrack
   JWT_SECRET=edutrack_super_secret_key_2024
   JWT_EXPIRE=30d
   PYTHON_SERVICE_URL=http://localhost:5000
   ```

2. **Install Backend Dependencies**
   ```bash
   npm install express mongoose bcryptjs jsonwebtoken cors dotenv axios multer
   ```

3. **Install React Dependencies**
   ```bash
   cd ../pandeyji
   npm install axios
   ```

4. **Install Camera UI Dependencies**
   ```bash
   cd ../camera-ui
   npm install express socket.io cors axios multer
   ```

### Step 2: Database Setup

1. **Start MongoDB**
   - Install MongoDB if not installed
   - Start MongoDB service:
   ```bash
   mongod
   ```

2. **Verify Database Connection**
   - Backend will automatically connect to MongoDB
   - Check console logs for "Connected to MongoDB" message

### Step 3: Python Service Setup

Ensure your Python face recognition service has these endpoints:

```python
# Expected Python service structure
@app.route('/register', methods=['POST'])
def register_face():
    # Register face with student_id
    # Return: {"success": True, "message": "Face registered"}

@app.route('/recognize', methods=['POST'])
def recognize_face():
    # Recognize face from base64 image
    # Return: {"success": True, "student_id": "123", "confidence": 0.95}
```

### Step 4: Running the System

#### Option A: Manual Start (Recommended for Development)

1. **Start Python Service** (Terminal 1)
   ```bash
   cd your_python_service_directory
   python app.py
   ```
   Verify: http://localhost:5000 should be accessible

2. **Start Backend** (Terminal 2)
   ```bash
   cd EduTrack_Backend
   npm start
   ```
   Verify: http://localhost:3000 should show "EduTrack Backend Server is running"

3. **Start React Frontend** (Terminal 3)
   ```bash
   cd pandeyji
   npm run dev
   ```
   Verify: http://localhost:5173 should show React app

4. **Start Camera UI** (Terminal 4)
   ```bash
   cd camera-ui
   npm start
   ```
   Verify: http://localhost:3001 should show Camera UI

#### Option B: Using Package Scripts

Add to each package.json:

**Backend package.json:**
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

**Camera UI package.json:**
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### Step 5: Testing the Integration

#### Test 1: Backend API
```bash
curl http://localhost:3000/api/auth/verify
# Should return authentication error (expected)
```

#### Test 2: React Frontend
1. Open http://localhost:5173
2. Try to register a new faculty account
3. Check browser console for any errors

#### Test 3: Camera UI
1. Open http://localhost:3001
2. Click "Start Camera"
3. Allow camera permissions
4. Try "Capture & Recognize"

#### Test 4: Face Recognition Flow
1. Register a student through mobile app (with face)
2. Use Camera UI to recognize the same student
3. Check if recognition works and displays student info

### Step 6: Verification Checklist

- [ ] MongoDB is running and connected
- [ ] Python service responds on port 5000
- [ ] Backend server runs on port 3000
- [ ] React app loads on port 5173
- [ ] Camera UI loads on port 3001
- [ ] Camera access works in browser
- [ ] Faculty can register/login on React app
- [ ] Face recognition works through Camera UI
- [ ] No CORS errors in browser console

## File Structure Verification

Ensure you have these key files:

```
EduTrack_Backend/
├── server.js ✓
├── controllers/
│   ├── authController.js ✓
│   └── webController.js ✓
├── models/
│   ├── Student.js ✓
│   ├── Faculty.js ✓
│   └── Web*.js ✓
└── routes/
    ├── auth.js ✓
    └── web.js ✓

pandeyji/
├── src/
│   ├── pages/Login.jsx ✓
│   └── services/api.js ✓
└── package.json ✓

camera-ui/
├── public/
│   ├── index.html ✓
│   ├── styles.css ✓
│   └── script.js ✓
├── server.js ✓
└── package.json ✓
```

## Common Issues & Solutions

### Issue 1: Port Already in Use
```bash
# Find process using port
netstat -ano | findstr :3000
# Kill process
taskkill /PID <PID_NUMBER> /F
```

### Issue 2: Camera Not Working
- Check browser permissions
- Try different browser (Chrome recommended)
- Ensure HTTPS or localhost (required for camera access)

### Issue 3: CORS Errors
- Verify CORS configuration in server.js
- Check if all origins are included
- Restart backend server after changes

### Issue 4: Face Recognition Fails
- Verify Python service is running
- Check Python service logs
- Ensure image format is correct (base64)

### Issue 5: Database Connection Failed
- Start MongoDB service
- Check MongoDB URI in .env
- Verify database name and permissions

## Development Tips

1. **Use nodemon for development:**
   ```bash
   npm install -g nodemon
   nodemon server.js
   ```

2. **Check logs regularly:**
   - Backend: Console output
   - React: Browser console (F12)
   - Camera UI: Browser console + activity logs

3. **Test incrementally:**
   - Start with backend only
   - Add React frontend
   - Add Camera UI last
   - Test face recognition integration

4. **Keep services running:**
   - Use separate terminals for each service
   - Don't close terminals while testing

## Production Deployment Notes

- Use PM2 for Node.js process management
- Configure proper environment variables
- Set up reverse proxy (nginx)
- Use HTTPS for camera access
- Configure proper CORS for production domains
- Set up database backups
- Monitor service health

## Support

If you encounter issues:
1. Check this guide first
2. Verify all prerequisites are met
3. Check console logs for errors
4. Test each component individually
5. Ensure all services are running on correct ports