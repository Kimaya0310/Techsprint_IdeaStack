# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies

```bash
# Install all dependencies (root, frontend, and backend)
npm run install:all
```

Or install separately:
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### Step 2: Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on http://localhost:3000

### Step 3: Open in Browser

Navigate to **http://localhost:3000** to see the application.

## 📱 Key Routes

- `/` - Landing page
- `/onboarding` - User registration
- `/dashboard` - Worker dashboard (requires login)
- `/report` - Report an issue
- `/emergency` - Emergency assistance
- `/rights` - Rights & legal assistant
- `/welfare` - Welfare schemes
- `/cases` - Case tracking
- `/ngo` - NGO/Authority dashboard
- `/admin` - Admin analytics dashboard

## 🧪 Testing Features

### As a Worker:
1. Click "Get Started" on landing page
2. Choose "Anonymous" or "Verified User"
3. Complete onboarding
4. Explore dashboard features
5. Report an issue
6. Track your cases

### As an NGO/Authority:
1. Navigate to `/ngo`
2. View assigned cases
3. Update case status
4. Add remarks

### As an Admin:
1. Navigate to `/admin`
2. View platform analytics
3. Check category distribution
4. Monitor performance metrics

## 📝 Notes

- **MongoDB is optional**: The app works with mock data if MongoDB is not available
- **All APIs are mocked**: Real integrations can be added later
- **OTP verification is mocked**: Use any 6-digit number during onboarding
- **Voice/Image features are mocked**: UI is ready for real integrations

## 🛠️ Troubleshooting

**Port already in use?**
- Change ports in `frontend/vite.config.js` and `backend/server.js`

**Dependencies not installing?**
- Try deleting `node_modules` and `package-lock.json`, then reinstall

**Backend not connecting?**
- Check if MongoDB is running (optional - app works without it)
- Check backend console for errors

## 📚 Next Steps

1. Set up MongoDB (optional) for persistent data
2. Integrate real OTP service (Twilio, AWS SNS, etc.)
3. Add cloud storage for images (AWS S3, Cloudinary)
4. Integrate speech-to-text API
5. Connect to real government portals
6. Deploy to production

