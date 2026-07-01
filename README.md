# Advanced Social Media Platform

A modern full-stack social media application built with the MERN Stack that allows users to register, create posts with images, like posts, comment, edit/delete their own content, and receive real-time notifications using Socket.io.

---

## Live Demo

- **Frontend:** https://advanced-social-media.vercel.app
- **Backend API:** https://advanced-social-media-backend.onrender.com

---

# Live Features

- JWT Authentication
- User Registration & Login
- Create Posts
- Upload Images using Cloudinary
- Like / Unlike Posts
- Add, Edit & Delete Comments
- Edit Your Posts
- Delete Your Posts
- Real-Time Like Notifications (Socket.io)
- Cloud Image Storage
- Responsive UI
- Secure Backend
- REST API Architecture

---

# Tech Stack

## Frontend

- React
- React Router DOM
- Axios
- React Hot Toast
- React Icons
- Socket.io Client
- CSS

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Multer
- Cloudinary
- Socket.io
- Helmet
- Compression
- Express Rate Limit
- Cookie Parser
- Morgan

---

# Project Structure

```
Advanced Social Media Platform
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── services
│   │   ├── styles
│   │   ├── utils
│   │   └── socket.js
│   │
│   ├── public
│   └── package.json
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── sockets
│   │   ├── utils
│   │   └── app.js
│   │
│   ├── tests
│   ├── server.js
│   └── package.json
│
├── docs
│
└── README.md
```

---

# Features

## Authentication

- User Registration
- User Login
- JWT Access Token Authentication
- Protected Routes
- Persistent Login
- Logout

---

## Posts

- Create Post
- Upload Image
- View Feed
- Edit Own Posts
- Delete Own Posts
- Like / Unlike Posts
- Real-time Like Updates

---

## Comments

- Add Comments
- Edit Own Comments
- Delete Own Comments
- View Comments Per Post

---

## Notifications

Implemented using Socket.io.

Whenever someone likes another user's post:

- Post owner instantly receives a notification.
- Notifications are delivered in real-time.
- No page refresh required.

---

## Image Upload

Images are uploaded using:

- Multer
- Cloudinary

Uploaded images are securely stored in Cloudinary and served through optimized URLs.

---

## Security

The backend includes several security enhancements.

- JWT Authentication
- Protected APIs
- Helmet Security Headers
- Rate Limiting
- CORS Protection
- Input Validation
- Secure Password Hashing (bcrypt)

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

## Backend

```bash
cd backend

npm install

npm run dev
```

---

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_jwt_secret

JWT_REFRESH_SECRET=your_refresh_secret

FRONTEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name

CLOUDINARY_API_KEY=your_api_key

CLOUDINARY_API_SECRET=your_api_secret
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api

VITE_SOCKET_URL=http://localhost:5000
```

---

# Database Schema

## User

```
User
│
├── username
├── fullName
├── email
├── password
├── profilePicture
├── createdAt
└── updatedAt
```

---

## Post

```
Post
│
├── author
├── caption
├── image
├── likes[]
├── comments[]
├── createdAt
└── updatedAt
```

---

## Comment

```
Comment
│
├── post
├── author
├── text
├── createdAt
└── updatedAt
```

---

# REST API

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |
| GET | /api/auth/me |

---

## Posts

| Method | Endpoint |
|---------|----------|
| GET | /api/posts |
| GET | /api/posts/:id |
| POST | /api/posts |
| PUT | /api/posts/:id |
| DELETE | /api/posts/:id |
| PUT | /api/posts/:id/like |

---

## Comments

| Method | Endpoint |
|---------|----------|
| GET | /api/comments/:postId |
| POST | /api/comments/:postId |
| PUT | /api/comments/:commentId |
| DELETE | /api/comments/:commentId |

---

# Real-Time Events

Socket.io Events

Client

```
join-user
join-post
```

Server

```
notification
post-liked
post-created
```

---

# Testing

Backend includes test setup for:

- Authentication
- Posts

Tests are located inside:

```
backend/tests
```

Run tests:

```bash
npm test
```

---

# Performance Optimizations

- Image optimization using Cloudinary
- Compression middleware
- Rate limiting
- Efficient MongoDB queries
- React component reuse
- Lazy API loading
- Optimized HTTP responses

---

# Screenshots

Add screenshots here.



- Login
![Login Page](docs/screenshots/login.png)
- Register
New users can create an account with profile details.

![Register Page](docs/screenshots/register.png)
- Home Feed
The home page displays posts from all users.

![Home Feed](docs/screenshots/home1.png)
![Home Feed 2](docs/screenshots/home2.png)
- Create Post
Users can create a new post with text and an optional image.

![Create Post](docs/screenshots/post.png)
- Edit Post
Post owners can edit their existing posts.

![Edit Post](docs/screenshots/edit.png)
- Delete Post
Users can delete their own posts after confirmation.

![Delete Post](docs/screenshots/delete.png)
- MongoDB Atlas Collections
MongoDB Atlas stores users, posts, comments, and likes.

![MongoDB](docs/screenshots/mongodb.png)
- Cloudinary Integration
Images uploaded through the application are stored securely in Cloudinary.

![Cloudinary](docs/screenshots/cloudinary.png)
- API Testing (Postman)
REST API endpoints tested successfully using Postman. Here POST

![Postman Testing](docs/screenshots/postmanPost.png)

---

## Deployment

- Frontend deployed on **Vercel**
- Backend deployed on **Render**
- Images hosted on **Cloudinary**
- Database hosted on **MongoDB Atlas**

---

# Conclusion

The Advanced Social Media Platform successfully demonstrates the development of a secure and responsive full-stack MERN application. It integrates authentication, CRUD operations, Cloudinary image uploads, and real-time notifications using Socket.io while following modern web development practices. This project strengthened my understanding of full-stack development and serves as a solid foundation for building scalable social networking applications.
