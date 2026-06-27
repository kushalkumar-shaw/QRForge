# QRForge Backend

This is the production-ready backend API for the QRForge SaaS application, built with Node.js, Express, MongoDB, and Cloudinary.

## Features
- User Authentication (JWT, bcrypt)
- QR Code Generation (URL, Text, WiFi, Contact)
- QR Code Storage (MongoDB, Cloudinary)
- History Management & Deletion
- QR Code Download
- Scan Analytics (Tracking & Redirection)
- Security Middleware (Helmet, CORS, Rate Limiting)

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- Cloudinary Account (for image hosting)

## Environment Setup
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
2. Update `.env` with your actual credentials (MongoDB URI, JWT Secret, Cloudinary API keys).

## Installation
```bash
# Install dependencies
npm install
```

## Running the Server
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Documentation

### 1. Authentication

**Register**
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Body**: `{ "name": "John Doe", "email": "john@example.com", "password": "password123" }`
- **Description**: Register a new user.

**Login**
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Body**: `{ "email": "john@example.com", "password": "password123" }`
- **Description**: Authenticate a user and receive a JWT.

### 2. QR Codes

**Generate QR Code**
- **URL**: `/api/qr/generate`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: 
  ```json
  {
    "text": "https://example.com",
    "type": "url",
    "size": 500,
    "color": "#000000",
    "background": "#ffffff"
  }
  ```
- **Description**: Generates a QR code, uploads it to Cloudinary, and saves it in the database.

**Get QR History**
- **URL**: `/api/qr/history`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Retrieves all QR codes created by the authenticated user.

**Delete QR Code**
- **URL**: `/api/qr/:id`
- **Method**: `DELETE`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Deletes a specific QR code belonging to the user.

**Download QR Code**
- **URL**: `/api/qr/download/:id`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Description**: Forces a download of the QR code image from Cloudinary.

### 3. Analytics & Redirection

**Scan QR Code**
- **URL**: `/api/qr/scan/:id`
- **Method**: `GET`
- **Description**: Public endpoint that increments the scan count for a QR code and redirects the user to the original text/URL.
