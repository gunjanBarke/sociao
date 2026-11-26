
# Sociao – Social Media Web Application

Sociao is a mobile-friendly social media web application built as a full-stack development project. It allows users to create accounts, log in securely, view a social feed, like and unlike posts, view their profiles, and create posts.

The application uses a React frontend, Node.js and Express backend, and SQLite database.

## Features

### Implemented
- User signup and login
- Password hashing using bcrypt
- Session-based authentication
- Protected API routes
- Database-backed social feed
- Like and unlike posts
- Persistent likes stored in SQLite
- Prevention of duplicate likes
- Session restoration after page refresh
- Logout functionality

### In Progress / Planned
- User profile screen with real database information
- Displaying posts created by the logged-in user
- Bottom navigation
- Create Post screen
- Improved loading, empty, and error states
- Responsive mobile-first UI

> Update these feature lists as you complete and test each feature.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- SQLite
- better-sqlite3

**Authentication and Security**
- bcryptjs for password hashing
- express-session for session management
- Protected routes
- HTTP-only session cookies

**Development Tools**
- Visual Studio Code
- Git and GitHub
- AI coding assistance

## Project Structure

```text
sociao/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── postsRoutes.js
│   ├── index.js
│   ├── seed.js
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── README.md
├── PROMPTS.md
└── .gitignore
```

## Prerequisites

Install the following before running the project:

- Node.js (LTS version recommended)
- npm
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd sociao
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder:

```env
PORT=5000
SESSION_SECRET=replace-with-a-long-random-secret
```

Do not commit your `.env` file.

### 5. Initialize and seed the database

From the `server` folder, run:

```bash
npm run seed
```

This initializes the database and inserts the sample users and posts.

### 6. Start the backend

From the `server` folder:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Demo Login

Use the following seeded account:

| Field | Value |
|---|---|
| Email | alex@example.com |
| Password | Sociao@123 |

These are development demo credentials only. Do not use them for a production deployment.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Restore/check current session |
| POST | `/api/auth/logout` | Log out |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Get authenticated user's feed |
| POST | `/api/posts` | Create a post |
| GET | `/api/posts/profile/me` | Get logged-in user's profile and posts |
| POST | `/api/posts/:postId/like` | Like a post |
| DELETE | `/api/posts/:postId/like` | Unlike a post |

All post endpoints require authentication.

## Database Design

The application uses three main tables:

- **users** – stores user accounts and profile information.
- **posts** – stores captions, image URLs, and post ownership.
- **likes** – stores the relationship between users and liked posts.

A unique database constraint on `(user_id, post_id)` prevents the same user from liking the same post more than once.

Passwords are stored as bcrypt hashes, not plain text.

## Testing Checklist

- [ ] Sign up with a new account.
- [ ] Log in with valid credentials.
- [ ] Verify invalid credentials show an error.
- [ ] Refresh the page and verify the session is restored.
- [ ] Verify logged-out users cannot access protected APIs.
- [ ] Load posts from the database.
- [ ] Like a post and refresh the page.
- [ ] Verify the like count persists.
- [ ] Unlike a post and verify the count updates.
- [ ] Verify duplicate likes are prevented.
- [ ] View the logged-in user's profile.
- [ ] Create a post and verify it appears in the feed.
- [ ] Log out successfully.

## Security and Development Notes

- Passwords are hashed using bcryptjs.
- Protected endpoints check the authenticated session.
- Session cookies are configured as HTTP-only.
- CORS is configured to allow the local Vite frontend with credentials.
- The current Express session MemoryStore is suitable only for local development and should be replaced with a persistent session store before production deployment.
- Configure secure cookies and HTTPS when deploying.

## AI-Assisted Development

AI coding assistance was used during development for planning, implementation guidance, debugging, and code explanations.

The full prompts used during development are documented in `PROMPTS.md`. Generated code was reviewed and tested as part of the development process.

## Future Improvements

- Comments on posts
- User-to-user messaging
- Image upload support
- Follow/unfollow functionality
- Notifications
- Improved mobile UI
- Persistent session storage for production

## Author

Developed as a full-stack social media application project.
