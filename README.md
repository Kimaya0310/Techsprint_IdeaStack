# Workers Rights Platform

A production-ready, responsive web application for empowering informal workers with rights awareness, welfare access, emergency help, and legal assistance.

## Features

- **Issue Reporting**: Report workplace violations via text, voice, or images
- **Emergency Assistance**: One-tap emergency help with location sharing
- **Rights Assistant**: AI-powered chatbot for labor rights information
- **Welfare Schemes**: Discover and apply for government welfare benefits
- **Case Tracking**: Track the status of reported cases with timeline
- **NGO Dashboard**: Manage and update case statuses
- **Admin Analytics**: Comprehensive dashboard with insights and metrics

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion (animations)
- React Router (routing)
- Axios (API calls)
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- CORS enabled

## Project Structure

```
.
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/         # React contexts (Auth, Language)
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   └── package.json
├── backend/
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── server.js          # Express server
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (optional - app works with mock data if MongoDB is not available)

### Setup

1. **Install dependencies for all projects:**
   ```bash
   npm run install:all
   ```

   Or install separately:
   ```bash
   # Install root dependencies
   npm install

   # Install frontend dependencies
   cd frontend
   npm install

   # Install backend dependencies
   cd ../backend
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cd backend
   cp .env.example .env
   ```
   
   Edit `.env` with your MongoDB URI (optional - app works without it)

3. **Start the development servers:**

   **Option 1: Run separately**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

   **Option 2: Use the root scripts**
   ```bash
   # Terminal 1
   npm run dev:backend

   # Terminal 2
   npm run dev:frontend
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Usage

### For Workers

1. **Get Started**: Click "Get Started" on the landing page
2. **Onboarding**: Choose anonymous or verified user, complete profile
3. **Dashboard**: Access all services from the worker dashboard
4. **Report Issues**: Use text, voice, or image to report workplace violations
5. **Track Cases**: Monitor case status and timeline
6. **Access Welfare**: Check eligibility and apply for government schemes
7. **Emergency Help**: One-tap emergency assistance

### For NGOs/Authorities

1. Navigate to `/ngo` route
2. View assigned cases
3. Update case status
4. Add remarks and resolution notes

### For Admins

1. Navigate to `/admin` route
2. View platform analytics
3. Monitor complaint categories
4. Track performance metrics

## API Endpoints

### Cases
- `POST /api/cases` - Create a new case
- `GET /api/cases?userId=xxx` - Get user's cases
- `GET /api/cases/:id` - Get specific case
- `POST /api/cases/:id/escalate` - Escalate a case

### Emergency
- `POST /api/emergency` - Send emergency request

### Rights Assistant
- `POST /api/rights/chat` - Chat with rights assistant

### Welfare Schemes
- `POST /api/welfare/check-eligibility` - Check scheme eligibility
- `POST /api/welfare/apply` - Apply for a scheme

### NGO Routes
- `GET /api/ngo/cases` - Get all cases
- `PUT /api/ngo/cases/:id` - Update case status
- `POST /api/ngo/cases/:id/remarks` - Add remark

### Admin Routes
- `GET /api/admin/dashboard` - Get dashboard statistics

## Features in Detail

### Multilingual Support
- Language selector in navigation
- Ready for English, Hindi, Tamil, Telugu, Kannada, Malayalam
- Language preference stored in localStorage

### Responsive Design
- Mobile-first approach
- Works on all screen sizes
- Touch-friendly interface

### Mock Data & APIs
- All APIs work with mock data if database is unavailable
- Graceful fallbacks for all features
- Production-ready structure

## Development

### Adding New Features

1. Create component in `frontend/src/components/`
2. Add route in `frontend/src/App.jsx`
3. Create API endpoint in `backend/routes/`
4. Add model if needed in `backend/models/`

### Styling

- Uses Tailwind CSS utility classes
- Custom styles in `frontend/src/index.css`
- Color scheme: Primary blue (#0073e6) with success green

## Deployment

### Frontend
```bash
cd frontend
npm run build
# Deploy the 'dist' folder to your hosting service
```

### Backend
```bash
cd backend
npm start
# Deploy to services like Heroku, Railway, or AWS
```

## Security Notes

- Implement proper authentication in production
- Add rate limiting for API endpoints
- Use environment variables for sensitive data
- Implement proper CORS policies
- Add input validation and sanitization

## Future Enhancements

- Real OTP verification via SMS gateway
- Speech-to-text integration
- Image upload to cloud storage
- Real-time notifications
- Advanced AI for rights assistant
- Integration with government portals
- Mobile app version

## License

MIT

## Support

For issues or questions, please contact: support@workersplatform.org

