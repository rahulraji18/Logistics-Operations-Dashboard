# Backend API Setup & Testing Guide

## ✅ Current Status
- **Backend Server**: Running on `http://localhost:4000`
- **Database**: Connected and migrated
- **Admin User**: Seeded and ready

## 🔧 Configuration

### Backend Port
```
PORT=4000  (defined in .env)
```

### Admin Credentials
```
Email: admin@logistics.com
Password: Admin@123
```

## 📝 API Endpoints

### 1. **Authentication** (`/api/auth`)

#### Login (Public - No Auth Required)
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@logistics.com",
  "password": "Admin@123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "accessToken": "eyJhbGci...",
    "refreshToken": "eyJhbGci..."
  }
}
```

#### Get Profile (Auth Required)
```
GET /api/auth/profile
Authorization: Bearer {accessToken}
```

#### Refresh Token (Public)
```
POST /api/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "{refreshToken}"
}
```

### 2. **Users** (`/api/users`)
**All endpoints require authentication**

#### Create User
```
POST /api/users
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "USER"  // optional
}
```

#### Get All Users
```
GET /api/users?page=1&limit=10
Authorization: Bearer {accessToken}
```

#### Get User by ID
```
GET /api/users/:id
Authorization: Bearer {accessToken}
```

#### Update User
```
PUT /api/users/:id
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com"
}
```

#### Delete User
```
DELETE /api/users/:id
Authorization: Bearer {accessToken}
```

### 3. **Delivery Executives** (`/api/delivery-executives`)
**All endpoints require authentication**

#### Create Delivery Executive
```
POST /api/delivery-executives
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "firstName": "Mike",
  "lastName": "Smith",
  "email": "mike@example.com",
  "phone": "1234567890",
  "status": "ACTIVE"
}
```

### 4. **Shipments** (`/api/shipments`)
**All endpoints require authentication**

#### Get All Shipments
```
GET /api/shipments?page=1&limit=10
Authorization: Bearer {accessToken}
```

### 5. **Dashboard** (`/api/dashboard`)
**All endpoints require authentication**

#### Get Dashboard KPIs
```
GET /api/dashboard/kpis
Authorization: Bearer {accessToken}
```

## 🧪 Testing with cURL

### Step 1: Login and Get Token
```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@logistics.com",
    "password": "Admin@123"
  }'
```

Copy the `accessToken` from the response.

### Step 2: Use Token for Protected Endpoints
```bash
TOKEN="your-access-token-here"

# Get all users
curl -X GET http://localhost:4000/api/users \
  -H "Authorization: Bearer $TOKEN"

# Create a new user
curl -X POST http://localhost:4000/api/users \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

## 🔴 Common Errors & Solutions

### CORS Error - "Failed to fetch"
**Cause**: Trying to access wrong port or server not running
**Solution**: 
- Ensure backend runs on `http://localhost:4000` (not 5000)
- Verify server is running: `npm run dev`
- Check browser console for actual error

### 401 - "Access token is required"
**Cause**: Missing or invalid Authorization header
**Solution**:
- Ensure you're including `Authorization: Bearer {token}` header
- Token must come from `/api/auth/login` endpoint
- Check token hasn't expired

### 400 - "Validation error"
**Cause**: Invalid request body data
**Solution**:
- Check required fields are present
- Email must be valid format
- Password must be at least 6 characters
- FirstName/LastName must be 2-100 characters

### 500 - Server Error
**Cause**: Database connection or server issue
**Solution**:
- Check database connection in terminal
- Verify DATABASE_URL in .env is correct
- Check server logs for detailed error

## 📊 API Documentation (Swagger)
```
http://localhost:4000/api-docs
```
Access interactive API documentation at the above URL.

## 🚀 Quick Start Command
```bash
cd backend
npm run dev
```

Server will start on `http://localhost:4000`

---

**Note**: Make sure to use `http://localhost:4000` in frontend API calls and API testing tools (Postman, Thunder Client, etc.), not `localhost:5000`.
