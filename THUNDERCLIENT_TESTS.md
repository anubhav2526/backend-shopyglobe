# ShoppyGlobe API - ThunderClient Testing Guide

This guide provides step-by-step instructions for testing all API endpoints using ThunderClient.

## 🚀 Prerequisites

1. **Install ThunderClient** in VS Code
2. **Start the server**: `npm run dev`
3. **Seed the database**: `node utils/seedData.js`
4. **MongoDB** should be running

## 📋 Test Collection Setup

### 1. Create Environment Variables
In ThunderClient, create an environment with these variables:
- `BASE_URL`: `http://localhost:3000/api`
- `TOKEN`: (leave empty initially)

## 🧪 API Endpoint Tests

### Authentication Tests

#### 1. User Registration
```http
POST {{BASE_URL}}/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "..."
  }
}
```

#### 2. User Login
```http
POST {{BASE_URL}}/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "..."
  }
}
```

**Save the token** from the response to the `TOKEN` environment variable.

#### 3. Get User Profile
```http
GET {{BASE_URL}}/auth/me
Authorization: Bearer {{TOKEN}}
```

**Expected Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  }
}
```

### Product Tests

#### 4. Get All Products
```http
GET {{BASE_URL}}/products
```

**Expected Response:**
```json
{
  "status": "success",
  "results": 12,
  "pagination": {
    "currentPage": 1,
    "totalPages": 2,
    "totalItems": 12,
    "itemsPerPage": 10
  },
  "data": {
    "products": [...]
  }
}
```

#### 5. Get Products with Filters
```http
GET {{BASE_URL}}/products?category=Electronics&page=1&limit=5&sort=price
```

#### 6. Get Single Product
```http
GET {{BASE_URL}}/products/64f8a1b2c3d4e5f6a7b8c9d0
```

**Expected Response:**
```json
{
  "status": "success",
  "data": {
    "product": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "name": "iPhone 15 Pro",
      "description": "Latest iPhone with A17 Pro chip...",
      "price": 999.99,
      "stockQuantity": 50,
      "category": "Electronics",
      "imageUrl": "...",
      "isActive": true,
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

#### 7. Get Product Categories
```http
GET {{BASE_URL}}/products/categories
```

**Expected Response:**
```json
{
  "status": "success",
  "data": {
    "categories": ["Electronics", "Fashion"]
  }
}
```

### Cart Tests (Protected Routes)

#### 8. Get User Cart
```http
GET {{BASE_URL}}/cart
Authorization: Bearer {{TOKEN}}
```

**Expected Response:**
```json
{
  "status": "success",
  "data": {
    "cart": {
      "_id": "...",
      "user": "...",
      "items": [],
      "totalAmount": 0,
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

#### 9. Add Product to Cart
```http
POST {{BASE_URL}}/cart
Authorization: Bearer {{TOKEN}}
Content-Type: application/json

{
  "productId": "64f8a1b2c3d4e5f6a7b8c9d0",
  "quantity": 2
}
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "Product added to cart successfully",
  "data": {
    "cart": {
      "_id": "...",
      "user": "...",
      "items": [
        {
          "product": {
            "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
            "name": "iPhone 15 Pro",
            "price": 999.99,
            "imageUrl": "...",
            "category": "Electronics"
          },
          "quantity": 2,
          "price": 999.99
        }
      ],
      "totalAmount": 1999.98
    }
  }
}
```

#### 10. Update Cart Item Quantity
```http
PUT {{BASE_URL}}/cart/64f8a1b2c3d4e5f6a7b8c9d0
Authorization: Bearer {{TOKEN}}
Content-Type: application/json

{
  "quantity": 3
}
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "Cart updated successfully",
  "data": {
    "cart": {
      "items": [
        {
          "product": {...},
          "quantity": 3,
          "price": 999.99
        }
      ],
      "totalAmount": 2999.97
    }
  }
}
```

#### 11. Remove Product from Cart
```http
DELETE {{BASE_URL}}/cart/64f8a1b2c3d4e5f6a7b8c9d0
Authorization: Bearer {{TOKEN}}
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "Product removed from cart successfully",
  "data": {
    "cart": {
      "items": [],
      "totalAmount": 0
    }
  }
}
```

#### 12. Clear Entire Cart
```http
DELETE {{BASE_URL}}/cart
Authorization: Bearer {{TOKEN}}
```

**Expected Response:**
```json
{
  "status": "success",
  "message": "Cart cleared successfully",
  "data": {
    "cart": {
      "items": [],
      "totalAmount": 0
    }
  }
}
```

## 🔍 Error Testing

### Test Invalid Authentication
```http
GET {{BASE_URL}}/cart
Authorization: Bearer invalid_token
```

**Expected Response:**
```json
{
  "status": "error",
  "message": "Invalid token. Please log in again."
}
```

### Test Invalid Product ID
```http
GET {{BASE_URL}}/products/invalid_id
```

**Expected Response:**
```json
{
  "status": "error",
  "message": "Invalid product ID"
}
```

### Test Product Not Found
```http
GET {{BASE_URL}}/products/64f8a1b2c3d4e5f6a7b8c9d1
```

**Expected Response:**
```json
{
  "status": "error",
  "message": "Product not found"
}
```

### Test Invalid Registration Data
```http
POST {{BASE_URL}}/auth/register
Content-Type: application/json

{
  "name": "J",
  "email": "invalid-email",
  "password": "123"
}
```

**Expected Response:**
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "value": "J",
      "msg": "Name must be between 2 and 50 characters",
      "path": "name",
      "location": "body"
    },
    {
      "type": "field",
      "value": "invalid-email",
      "msg": "Please provide a valid email",
      "path": "email",
      "location": "body"
    },
    {
      "type": "field",
      "value": "123",
      "msg": "Password must be at least 6 characters long",
      "path": "password",
      "location": "body"
    }
  ]
}
```

## 📊 Test Checklist

### Authentication (60 marks)
- [ ] User Registration (POST /auth/register)
- [ ] User Login (POST /auth/login)
- [ ] Get User Profile (GET /auth/me)
- [ ] JWT Token Validation
- [ ] Password Hashing
- [ ] Input Validation

### Products (60 marks)
- [ ] Get All Products (GET /products)
- [ ] Get Single Product (GET /products/:id)
- [ ] Product Filtering (category, search)
- [ ] Product Pagination
- [ ] Product Sorting
- [ ] Get Categories (GET /products/categories)

### Cart Management (Protected Routes)
- [ ] Get Cart (GET /cart)
- [ ] Add to Cart (POST /cart)
- [ ] Update Cart (PUT /cart/:productId)
- [ ] Remove from Cart (DELETE /cart/:productId)
- [ ] Clear Cart (DELETE /cart)
- [ ] Authentication Protection

### Error Handling (20 marks)
- [ ] Invalid Token Handling
- [ ] Product Not Found
- [ ] Validation Errors
- [ ] Database Errors
- [ ] Server Errors

### MongoDB Integration (50 marks)
- [ ] Product Collection
- [ ] User Collection
- [ ] Cart Collection
- [ ] CRUD Operations
- [ ] Data Relationships

## 📸 Screenshots Required

Take screenshots of the following ThunderClient tests:

1. **User Registration** - Successful registration response
2. **User Login** - Successful login with JWT token
3. **Get Products** - Products list with pagination
4. **Get Single Product** - Product details
5. **Add to Cart** - Product added to cart
6. **Update Cart** - Cart item quantity updated
7. **Remove from Cart** - Product removed from cart
8. **Error Handling** - Invalid token response
9. **MongoDB Database** - Collections and documents

## 🎯 Testing Tips

1. **Save the JWT token** from login response to use in protected routes
2. **Use product IDs** from the get products response for cart operations
3. **Test error scenarios** to ensure proper error handling
4. **Verify data consistency** between requests
5. **Check response status codes** (200, 201, 400, 401, 404, 500)

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start MongoDB (if local)
mongod

# Seed database
node utils/seedData.js

# Start server
npm run dev

# Run automated tests
node test-api.js
```

## 📝 Notes

- All cart routes require authentication (JWT token)
- Product IDs are required for cart operations
- Stock validation is implemented for cart operations
- Comprehensive error handling for all endpoints
- Input validation using express-validator
- Secure password hashing with bcrypt
- JWT token expiration set to 30 days 