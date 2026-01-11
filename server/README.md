# DSA Sheet Backend

Backend API for the DSA Sheet Web Application built with Node.js, Express, and MongoDB.

## Features

- User authentication (Register/Login) with JWT
- Topic management
- Subtopic/Problem tracking with progress indicators
- Progress statistics by difficulty level

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dsa-sheet-app
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

3. Make sure MongoDB is running on your system.

4. Seed the database with initial data:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Topics
- `GET /api/topics` - Get all topics
- `GET /api/topics/:id` - Get a specific topic

### Progress
- `GET /api/progress` - Get all progress for authenticated user
- `POST /api/progress/update` - Update progress for a subtopic
- `GET /api/progress/stats` - Get progress statistics
- `GET /api/progress/topic/:topicId` - Get progress for a specific topic
