# CodeFolio Portfolio Manager

A full-stack developer portfolio and content management system built with **React.js (Vite)**, **Node.js/Express**, and **MongoDB**.

## 🚀 Features

| Module | Features |
| :--- | :--- |
| **Portfolio Builder** | Create beautiful portfolios with dynamic layouts (Cyberpunk, Minimalist, Corporate) |
| **Content Management System** | Easily manage Projects, Work Experience, Skills, and Clients |
| **Snippet Manager** | Store, categorize, and showcase reusable code snippets |
| **Public Profiles** | Shareable public pages for your portfolio and snippets |
| **Authentication** | Secure JWT-based registration, login, and private routes |

## 🚀 Quick Start

### Prerequisites

* Node.js 18+
* MongoDB running locally or MongoDB Atlas URI

### 1. Database Setup

1. Start your local MongoDB server (or use an Atlas cluster).
2. The database will be created automatically upon connection.

### 2. Environment Variables

Create `.env` files in both backend and frontend directories:

**backend/.env**
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/codefolio
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 3. Start Backend

```bash
cd backend
npm install
npm run dev
```

### 4. Start Frontend

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` and the backend API on `http://localhost:5000`.
