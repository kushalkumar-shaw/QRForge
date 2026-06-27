# QRForge API Documentation

Base URL: `http://localhost:5000` (or your deployed URL)

All endpoints returning JSON will follow this standard format:

**Success Response Format:**
```json
{
  "success": true,
  "message": "Descriptive message",
  "data": { ... }
}
```

**Error Response Format:**
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 1. Authentication

### Register User
Register a new user in the system.

- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Auth Required:** No

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
}
```

### Login User
Authenticate an existing user.

- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Auth Required:** No

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
}
```

---

## 2. QR Code Management

*Note: The following routes require a valid JWT token in the `Authorization` header.*
`Authorization: Bearer <your_token>`

### Generate QR Code
Generate a new QR code, save the image to Cloudinary, and store the record in the database.

- **URL:** `/api/qr/generate`
- **Method:** `POST`
- **Auth Required:** Yes

**Request Body:**
```json
{
  "text": "https://example.com",
  "type": "url",           // "url", "text", "wifi", or "contact"
  "size": 500,             // Optional (default: 500)
  "color": "#000000",      // Optional (default: #000000)
  "background": "#ffffff"  // Optional (default: #ffffff)
}
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "QR Code generated successfully",
  "data": {
    "qrImage": "https://res.cloudinary.com/your-cloud/image/upload/v12345/qrforge/abcd123.png",
    "id": "60d0fe4f5311236168a109cb"
  }
}
```

### Get QR Code History
Retrieve a list of all QR codes created by the authenticated user, sorted by newest first.

- **URL:** `/api/qr/history`
- **Method:** `GET`
- **Auth Required:** Yes

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "History fetched successfully",
  "data": [
    {
      "_id": "60d0fe4f5311236168a109cb",
      "userId": "60d0fe4f5311236168a109ca",
      "text": "https://example.com",
      "type": "url",
      "imageUrl": "https://res.cloudinary.com/...",
      "scans": 5,
      "createdAt": "2023-10-25T10:00:00.000Z",
      "updatedAt": "2023-10-26T12:00:00.000Z"
    }
  ]
}
```

### Delete QR Code
Delete a specific QR code by its ID. Users can only delete their own QR codes.

- **URL:** `/api/qr/:id`
- **Method:** `DELETE`
- **Auth Required:** Yes

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "QR Code deleted successfully",
  "data": {}
}
```

### Download QR Code
Force a download of the QR code image. This endpoint redirects to the Cloudinary URL with the `fl_attachment` flag.

- **URL:** `/api/qr/download/:id`
- **Method:** `GET`
- **Auth Required:** Yes

**Response:**
*302 Redirect to the Cloudinary image URL.*

---

## 3. Analytics and Redirection

### Scan QR Code
Public endpoint used when a user scans the physical QR code. It increments the scan counter in the database and redirects the user to the original destination (e.g., the URL or text).

- **URL:** `/api/qr/scan/:id`
- **Method:** `GET`
- **Auth Required:** No

**Response:**
*302 Redirect to the original `text` value of the QR code.*
