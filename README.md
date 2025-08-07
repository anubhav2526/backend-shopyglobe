# ShoppyGlobe E-commerce API

A complete Node.js and Express.js backend API for the ShoppyGlobe e-commerce application with MongoDB integration and JWT authentication.

## 📁 GitHub Repository
**Repository Link**: [https://github.com/anubhav2526/backend-shopyglobe](https://github.com/anubhav2526/backend-shopyglobe)

## 🚀 Live Demo
**API Base URL**: `http://localhost:3000` (when running locally)

## 🚀 Features

- **Node.js & Express.js Setup** - Complete API structure with proper routing
- **MongoDB Integration** - Database models for Products, Users, and Cart
- **JWT Authentication** - Secure user registration and login
- **Cart Management** - Add, update, and remove items from shopping cart
- **Product Management** - Fetch products with filtering and pagination
- **Error Handling** - Comprehensive error handling and validation
- **Security** - Protected routes and input validation

## 📋 Requirements

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/anubhav2526/backend-shopyglobe.git
   cd backend-shopyglobe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `config.env` and update the values:
   ```env
   MONGODB_URI=mongodb://localhost:27017/shoppyglobe
   JWT_SECRET=your_jwt_secret_key_here
   PORT=3000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your system
   - Or use MongoDB Atlas (cloud)

5. **Seed the database (optional)**
   ```bash
   node utils/seedData.js
   ```

6. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /auth/me
Authorization: Bearer <jwt_token>
```

### Product Endpoints

#### Get All Products
```http
GET /products?page=1&limit=10&category=Electronics&search=iphone&sort=price
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `category` - Filter by category
- `search` - Search in product name and description
- `sort` - Sort by: `price`, `price-desc`, `name`, `createdAt`

#### Get Single Product
```http
GET /products/:id
```

#### Get Product Categories
```http
GET /products/categories
```

### Cart Endpoints (Protected - Requires Authentication)

#### Get User Cart
```http
GET /cart
Authorization: Bearer <jwt_token>
```

#### Add Product to Cart
```http
POST /cart
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "productId": "64f8a1b2c3d4e5f6a7b8c9d0",
  "quantity": 2
}
```

#### Update Cart Item Quantity
```http
PUT /cart/:productId
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove Product from Cart
```http
DELETE /cart/:productId
Authorization: Bearer <jwt_token>
```

#### Clear Entire Cart
```http
DELETE /cart
Authorization: Bearer <jwt_token>
```

## 🗄️ Database Schema

### Product Schema
```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required),
  stockQuantity: Number (required),
  category: String (required),
  imageUrl: String,
  isActive: Boolean (default: true),
  timestamps: true
}
```

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin']),
  isActive: Boolean (default: true),
  timestamps: true
}
```

### Cart Schema
```javascript
{
  user: ObjectId (ref: User, required),
  items: [{
    product: ObjectId (ref: Product, required),
    quantity: Number (required),
    price: Number (required)
  }],
  totalAmount: Number (calculated),
  timestamps: true
}
```

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - Bcrypt encryption for passwords
- **Input Validation** - Express-validator for request validation
- **Error Handling** - Comprehensive error handling middleware
- **CORS** - Cross-origin resource sharing enabled
- **Helmet** - Security headers middleware

## 🧪 Testing with ThunderClient

### 1. User Registration
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### 2. User Login
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### 3. Get Products
```http
GET http://localhost:3000/api/products
```

### 4. Add to Cart (with token)
```http
POST http://localhost:3000/api/cart
Authorization: Bearer <token_from_login>
Content-Type: application/json

{
  "productId": "64f8a1b2c3d4e5f6a7b8c9d0",
  "quantity": 1
}
```

## 📁 Project Structure

```
shoppyglobe-api/
├── models/
│   ├── Product.js
│   ├── User.js
│   └── Cart.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   └── cartRoutes.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── utils/
│   └── seedData.js
├── config.env
├── package.json
├── server.js
└── README.md
```

## 🚀 Deployment

### Environment Variables
Make sure to set the following environment variables in production:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - A strong secret key for JWT tokens
- `NODE_ENV` - Set to 'production'

### MongoDB Atlas Setup
1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in your environment variables

## 📝 API Response Format

### Success Response
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description"
}
```

## 🔧 Development

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `node utils/seedData.js` - Seed database with sample data

### Adding New Features
1. Create models in `models/` directory
2. Create routes in `routes/` directory
3. Add middleware in `middleware/` directory
4. Update `server.js` to include new routes

## 📞 Support

For any issues or questions, please create an issue in the repository.

## 📄 License

This project is licensed under the MIT License.

---

**ShoppyGlobe API** - Built with ❤️ using Node.js, Express.js, and MongoDB 