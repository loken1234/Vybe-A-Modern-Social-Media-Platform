<div align="center">

# VYBE — Modern Social Media Platform

**Not just a platform, it is a VYBE.**

A full-stack MERN social media application featuring photo & video posts, 24-hour stories, short-form video loops, real-time messaging, online presence, and creator profiles.

[![Live Demo](https://img.shields.io/badge/Live%20App-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://vybe-a-modern-social-media-platform.onrender.com)
[![Backend API](https://img.shields.io/badge/Backend%20API-Render-000000?style=for-the-badge&logo=render&logoColor=white)](https://backend-of-vybe.onrender.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com)

</div>

---

## Live Links

- **Frontend:** https://vybe-a-modern-social-media-platform.onrender.com
- **Backend:** https://backend-of-vybe.onrender.com

### Demo Account (Seeded)
You can explore the live app using any seeded account (password: `password123`):
- `aarav_mehta`
- `ananya_sharma`
- `kabir_verma`
- `zoya_khan`
- `rohan_nair`

---

## Features

- **Authentication & Security:** Sign up, sign in, sign out, JWT cookie-based sessions (`httpOnly`), and OTP-based password reset via Nodemailer.
- **Feed (Images & Videos):** Create image or video posts with captions, like/unlike, comment in real time, and bookmark/save posts.
- **24-Hour Stories:** Upload image/video stories with automatic 24-hour TTL expiration and viewer tracking.
- **Loops (Short Videos):** Vertical short-form video feed with likes and comments.
- **Real-Time Chat & Online Status:** 1-on-1 messaging (text + image sharing) powered by **Socket.IO**, plus live online user indicators.
- **Profiles & Social Graph:** View creator profiles, edit profile details and avatar (Cloudinary), follow/unfollow users, and browse Suggested Users.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 7, Redux Toolkit, React Router 7, Tailwind CSS 4, Axios, Socket.IO Client |
| **Backend** | Node.js, Express 5, MongoDB & Mongoose 9, Socket.IO 4, JWT, Bcryptjs, Multer, Nodemailer |
| **Media Storage** | Cloudinary |
| **Deployment** | Render (Static Site for Frontend + Web Service for Backend) via `render.yaml` |

---

## Project Structure

```text
vybe/
├── backend/
│   ├── config/          # MongoDB, Cloudinary, Mailer, JWT token helpers
│   ├── controllers/     # Auth, User, Post, Story, Loop, Message handlers
│   ├── middleware/      # JWT auth guard & Multer upload middleware
│   ├── models/          # Mongoose schemas (User, Post, Story, Loop, Conversation, Message, Notification)
│   ├── routes/          # Express API routes (/api/auth, /api/user, /api/post, /api/story, /api/loop, /api/message)
│   ├── index.js         # Express app & CORS entry point
│   ├── socket.js        # Socket.IO server & online user tracking
│   └── seed.js          # Idempotent database seed script
├── frontend/
│   ├── public/          # Static assets & _redirects for SPA routing
│   └── src/
│       ├── components/  # Post, VideoPlayer, LeftHome, RightHome, OtherUser, FollowButton, etc.
│       ├── hooks/       # Data-fetching hooks (current user, posts, stories, loops, chats)
│       ├── Pages/       # Home, SignIn, SignUp, ForgotPassword, Profile, EditProfile, Upload, Loops, Messages, MessageArea, Story, Search
│       └── redux/       # Redux Toolkit store & slices
└── render.yaml          # Render Blueprint for two-service deployment
```

---

## Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/loken1234/Vybe-A-Modern-Social-Media-Platform.git
cd Vybe-A-Modern-Social-Media-Platform
```

### 2. Configure Backend (`backend/.env`)
Create `backend/.env` with:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL=your_smtp_email
EMAIL_PASS=your_smtp_app_password
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLIENT_URL=http://localhost:5173
```

### 3. Install & Run Backend
```bash
cd backend
npm install
npm run seed   # Optional: populate sample users, posts, stories, loops & chats
npm run dev
```

### 4. Install & Run Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Deployment on Render

This repository includes a [`render.yaml`](./render.yaml) blueprint for deploying as two services:

1. **Backend Web Service** (`Root Directory: backend`, `Build: npm install`, `Start: npm start`)
   - Set `NODE_ENV=production`, `CLIENT_URL=<frontend-url>`, and your MongoDB, JWT, Email, and Cloudinary keys.
2. **Frontend Static Site** (`Root Directory: frontend`, `Build: npm install && npm run build`, `Publish: dist`)
   - Set `VITE_SERVER_URL=<backend-url>`.
   - Add a **Redirect/Rewrite** rule: `/*` → `/index.html` (`Rewrite`).
