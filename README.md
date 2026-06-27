# QRForge

QRForge is a complete SaaS application that allows users to generate, customize, and manage QR codes. It supports various QR code formats, including URLs, Text, WiFi credentials, and Contact Information (vCard). The platform provides a modern dashboard for creating QR codes, visualizing history, and managing stored QR codes securely.

The system is built using an MVC architecture on the backend (Node.js, Express, MongoDB) and a highly aesthetic frontend powered by React, Tailwind CSS, and Framer Motion.

## Features

- **User Authentication**: Secure JWT-based login and registration.
- **QR Code Generation**: Instantly encode text, URLs, Wi-Fi credentials, or Contact Cards.
- **Customization**: Adjust QR code sizes, foreground, and background colors.
- **Cloud Storage**: QR codes are saved as images and securely stored in Cloudinary.
- **QR History Dashboard**: View, download, or delete past QR codes.
- **Modern UI**: A responsive, premium dark-mode interface with glassmorphism effects.

## Tech Stack

**Frontend:**
- React 19 + Vite
- Tailwind CSS v4
- Framer Motion
- React Router DOM
- Axios

**Backend:**
- Node.js & Express
- MongoDB & Mongoose
- JSON Web Tokens (JWT) & bcryptjs
- QRCode & Cloudinary (Image handling)

---

## Installation & Setup

### 1. Clone or Download the Repository
Make sure you have Node.js and MongoDB installed on your system.

### 2. Backend Setup
Navigate into the `backend` directory and install the dependencies:
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and add the following keys:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Cloudinary credentials for storing QR images
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_KEY=your_cloudinary_key
CLOUDINARY_SECRET=your_cloudinary_secret
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Navigate into the `frontend` directory and install the dependencies:
```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder (if your backend runs on a different port/URL):
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

### 1. Authentication

**Register a User**
- **Endpoint:** `POST /auth/register`
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Success Response:**
  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "data": {
      "name": "John Doe",
      "email": "john@example.com",
      "token": "eyJhbGciOiJIUz..."
    }
  }
  ```

**Login**
- **Endpoint:** `POST /auth/login`
- **Request Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Success Response:**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "name": "John Doe",
      "email": "john@example.com",
      "token": "eyJhbGciOiJIUz..."
    }
  }
  ```

### 2. QR Code Management
*Note: All QR endpoints require the `Authorization` header: `Bearer <your_token>`*

**Generate QR Code**
- **Endpoint:** `POST /qr/generate`
- **Request Body:**
  ```json
  {
    "text": "https://example.com",
    "type": "url",
    "size": 500,
    "color": "#000000",
    "background": "#ffffff"
  }
  ```
- **Success Response:**
  ```json
  {
    "success": true,
    "message": "QR Code generated successfully",
    "data": {
      "qrImage": "https://res.cloudinary.com/...",
      "id": "60d0fe..."
    }
  }
  ```

**Get QR Code History**
- **Endpoint:** `GET /qr/history`
- **Success Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "60d0fe...",
        "text": "https://example.com",
        "type": "url",
        "imageUrl": "https://res.cloudinary.com/...",
        "createdAt": "2023-10-25T10:00:00.000Z"
      }
    ]
  }
  ```

**Delete QR Code**
- **Endpoint:** `DELETE /qr/:id`
- **Success Response:**
  ```json
  {
    "success": true,
    "message": "QR Code deleted successfully"
  }
  ```
