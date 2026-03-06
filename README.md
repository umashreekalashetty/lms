# Learning Management System (LMS)

A production-grade full-stack Learning Management System built with Next.js 14, Express, TypeScript, and MySQL.

## Features

- ✅ JWT Authentication with Access & Refresh Tokens
- ✅ Video Progress Tracking with Auto-save
- ✅ Content Locking (Must complete previous video to unlock next)
- ✅ YouTube Video Integration
- ✅ Subject/Section/Video Hierarchy
- ✅ Responsive UI with TailwindCSS
- ✅ Protected Routes
- ✅ Automatic Token Refresh
- ✅ Excel Data Import

## Tech Stack

### Backend
- Node.js + Express + TypeScript
- MySQL (Aiven)
- JWT for access tokens (15 min expiry)
- Refresh tokens stored in DB (30 day expiry)
- bcrypt for password hashing

### Frontend
- Next.js 14 (App Router)
- TailwindCSS
- Zustand for state management
- Axios with interceptors
- React YouTube Player

## Project Structure

```
LMS/
├── backend/
│   ├── src/
│   │   ├── config/          # Database config, migrations, seeds
│   │   ├── modules/         # Feature modules (auth, subjects, videos, progress)
│   │   ├── middleware/      # Auth, error handling, validation
│   │   ├── utils/           # JWT, password, ordering utilities
│   │   ├── types/           # TypeScript types
│   │   ├── app.ts           # Express app setup
│   │   └── server.ts        # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── app/                 # Next.js pages
│   ├── components/          # React components
│   ├── lib/                 # Utilities (API client)
│   ├── store/               # Zustand stores
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- MySQL database accessible (Aiven MySQL provided)
- npm or yarn package manager

### 1. Backend Setup

```bash
cd backend

# Install dependencies
Set-ExecutionPolicy -Scope Process Unrestricted
npm install

# Configure environment variables (already set in .env)
# Edit .env file if needed:
# - Database connection (already configured for Aiven)
# - JWT_SECRET
# - FRONTEND_URL

# Run database migrations
# First, compile TypeScript to JavaScript
npm run build

# Then run the migration SQL manually on your MySQL database
# Use MySQL Workbench or command line:
mysql -h mysql-1c1807e4-kalashettyumashree-fc5d.i.aivencloud.com -P 22099 -u avnadmin -p defaultdb < src/config/migrations/001_initial_schema.sql

# Import data from Excel (if you have the file)
npm run seed "path/to/Learning Management System.xlsx"

# Start development server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
Set-ExecutionPolicy -Scope Process Unrestricted
npm install

# Configure environment variables (already set in .env.local)
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/:userId/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout (revoke refresh token)

### Subjects
- `GET /api/subjects` - Get all published subjects
- `GET /api/subjects/:subjectId` - Get subject by ID
- `GET /api/subjects/:subjectId/tree` - Get subject tree with sections/videos (auth required)

### Videos
- `GET /api/videos/:videoId` - Get video details with lock status (auth required)
- `GET /api/subjects/:subjectId/first-video` - Get first video of subject (auth required)

### Progress
- `GET /api/progress/videos/:videoId` - Get video progress (auth required)
- `POST /api/progress/videos/:videoId` - Update video progress (auth required)
- `GET /api/progress/subjects/:subjectId` - Get subject progress (auth required)

### Health
- `GET /api/health` - Health check endpoint

## Database Schema

The application uses the following main tables:
- `users` - User accounts
- `subjects` - Course subjects
- `sections` - Sections within subjects
- `videos` - Videos within sections
- `enrollments` - User-subject enrollments
- `video_progress` - Video watching progress
- `refresh_tokens` - JWT refresh tokens

## Key Features Explained

### 1. Authentication Flow
1. User registers/logs in → receives access token (15 min) + refresh token (30 days)
2. Access token stored in localStorage
3. Refresh token stored in HTTP-only cookie
4. When access token expires, frontend automatically refreshes it
5. If refresh fails, user is logged out

### 2. Video Locking Logic
- Videos are ordered globally across sections
- First video is always unlocked
- Each subsequent video is locked until the previous one is completed
- Completion happens when video reaches end (auto-detected)

### 3. Progress Tracking
- Frontend sends progress updates every few seconds (debounced)
- Progress capped at video duration
- Auto-marks as completed when position >= duration
- Multi-tab safe via UPSERT logic

## Testing

### Backend Tests

```bash
cd backend
npm test
```

Tests cover:
- Ordering logic
- Lock enforcement
- Progress upsert
- Authentication flow

## Troubleshooting

### Database Connection Issues
- Ensure SSL is enabled for Aiven connection
- Check firewall rules allow connection from your IP
- Verify credentials in .env file

### Frontend Not Connecting to Backend
- Ensure backend is running on port 5000
- Check NEXT_PUBLIC_API_URL in .env.local
- Check CORS configuration in backend

### Excel Import Fails
- Ensure Excel file has correct columns:
  - Column A: Subject Title
  - Column B: Subject Slug
  - Column C: Subject Description
  - Column D: Section Title
  - Column E: Section Order
  - Column F: Video Title
  - Column G: Video Order
  - Column H: YouTube URL
  - Column I: Video Description (optional)

## Production Deployment

### Backend (Render)
1. Push code to Git repository
2. Create new Web Service on Render
3. Connect repository
4. Set environment variables
5. Deploy

### Frontend (Vercel)
1. Push code to Git repository
2. Import project in Vercel
3. Set environment variable: NEXT_PUBLIC_API_URL
4. Deploy

## Security Considerations

- All passwords hashed with bcrypt
- JWT secrets stored in environment variables
- Refresh tokens revocable via database
- CORS properly configured
- Rate limiting on auth endpoints
- SQL injection prevention via parameterized queries
- Helmet security headers

## License

MIT
