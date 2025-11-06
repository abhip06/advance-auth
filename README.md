# 🔐 MERN Authentication System

## Secure • Scalable • Modern

A fully-fledged **Authentication and Authorization** system built using the **MERN Stack** —  
featuring robust security with **JWT (Access & Refresh Tokens)**, **CSRF Protection**, **Email Verification**, **Password Reset**, and **OTP-based Account Verification**.

This project demonstrates real-world authentication flow implementation using **TypeScript**, **Redux Toolkit**, **TailwindCSS**, and **Axios**, ensuring scalability, security, and developer productivity.

---

## ⚙️ Tech Stack Overview

| Layer | Technology | Description |
|-------|-------------|-------------|
| **Frontend** | React (TypeScript + Vite) | Fast, type-safe, modular UI development |
|  | TailwindCSS | Utility-first styling framework |
|  | Redux Toolkit | Centralized state management |
|  | Axios | HTTP client for API communication |
| **Backend** | Node.js + Express.js | RESTful API server |
|  | MongoDB + Mongoose | NoSQL database with schema-based modeling |
|  | JWT (Access + Refresh Tokens) | Authentication and authorization mechanism |
|  | Nodemailer | Email verification and password reset |
|  | CSRF Protection | Cross-site request forgery prevention middleware |
| **Security** | Bcrypt, CORS, Helmet, Express-rate-limit | Advanced app-level security |

---

## 🧩 Features

✅ User registration with email verification link  
✅ Login with JWT (Access + Refresh Tokens)  
✅ Secure token rotation (auto-refresh on expiration)  
✅ CSRF token generation & validation for API protection  
✅ Password reset via email link  
✅ OTP-based login verification (two-step authentication)  
✅ Role-based route protection  
✅ Secure cookie-based session management (HttpOnly, SameSite)  
✅ TypeScript integration across both frontend & backend  

---

## 🖥️ Local Setup Guide

Follow the instructions below to run both the **frontend** and **backend** locally.

---

## 🧱 Backend Setup (`/backend`)

### Prerequisites

Ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (Local instance or Atlas cluster)

---

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>/server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a .env file inside the server directory:

```bash
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/auth_db

# JWT Configuration
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRE=15m
REFRESH_TOKEN_EXPIRE=7d

# CSRF Token Secret
CSRF_SECRET=your_csrf_secret

# Email Configuration (Nodemailer)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
CLIENT_URL=http://localhost:5173
```

⚠️ Note: Never commit your .env file to GitHub.

Use .gitignore to prevent exposing secrets.

### 4. Start the Server

```bash
cd backend
npm run dev
```

### 📡 API Endpoints Overview

Below are some of the key routes available in the backend:

| **Method** | **Endpoint** | **Description** |
|-------------|--------------|-----------------|
| `POST` | `/api/v1/auth/register` | Register a new user |
| `POST` | `/api/v1/auth/login` | Log in and receive access + refresh tokens |
| `POST` | `/api/v1/auth/refresh-token` | Get a new access token using refresh token |
| `POST` | `/api/v1/auth/logout` | Log out the user and invalidate refresh token |
| `POST` | `/api/v1/auth/verify-email` | Verify user email using verification link |
| `POST` | `/api/v1/auth/verify-otp` | Verify OTP during login |
| `POST` | `/api/v1/auth/request-password-reset` | Request password reset via email |
| `POST` | `/api/v1/auth/reset-password` | Reset password using reset token |

## 🎨 Frontend Setup (`/frontend`)

### 1. Navigate to Client Directory

```bash
cd ../client
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a .env file in the client directory:

```bash
VITE_API_BASE_URL=http://localhost:8000
```

### 4. Run the Frontend Application

```bash
npm run dev
```

