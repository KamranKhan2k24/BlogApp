# 📝 BlogApp — MERN Stack Blog Application

A full-stack blog application built with the MERN stack (MongoDB, Express, React, Node.js) that allows users to create, read, and delete blog posts.

## 🚀 Live Demo
Coming soon...

## ✨ Features
- 📝 Create new blog posts
- 📖 Read all blog posts
- 🗑️ Delete blog posts
- 💾 Data persists in MongoDB
- ⚡ Real-time UI updates with React

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- JavaScript (ES6+)
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- CORS

## 📁 Project Structure

```
BlogApp/
├── blog-frontend/     ← React frontend
│   └── src/
│       └── App.jsx
└── blog-backend/      ← Node.js backend
    ├── models/
    │   └── Post.js
    ├── routes/
    │   └── posts.js
    ├── db.js
    └── server.js
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js installed
- MongoDB installed

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/BlogApp.git
cd BlogApp
```

### 2. Setup Backend
```bash
cd blog-backend
npm install
npm run dev
```

### 3. Setup Frontend
```bash
cd blog-frontend
npm install
npm run dev
```

### 4. Open in browser
```
http://localhost:5173
```

## 🌐 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/posts | Get all posts |
| POST | /api/posts | Create new post |
| DELETE | /api/posts/:id | Delete a post |

## 👨‍💻 Developer
**Kamran Khan**
- GitHub: [@KamranKhan2k24](https://github.com/KamranKhan2k24)
- YouTube: [YourKamranHere](https://youtube.com/@YourKamranHere)
- Instagram: [@yourkamranhere](https://instagram.com/yourkamranhere)

## 📄 License
MIT License
