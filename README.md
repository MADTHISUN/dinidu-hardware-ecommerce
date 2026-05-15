# Dinidu Hardware E-Commerce Platform

A full-stack MERN (MongoDB, Express, React, Node.js) e-commerce platform for hardware products.

## Features

### Customer Features
- Browse products by category with search and filter
- Product details with reviews and ratings
- Shopping cart functionality
- User authentication (Register/Login)
- User profile management
- Order placement and tracking
- Multiple payment methods
- Order history

### Admin Features
- Dashboard with statistics
- Product management (CRUD operations)
- Order management and status updates
- User management
- Category management
- Image upload for products

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose ODM
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Express Rate Limiting & Helmet for security

### Frontend
- React 19 with Vite
- Redux Toolkit for state management
- React Router for navigation
- Axios for API calls
- React Toastify for notifications
- React Icons for UI icons

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6.0 or higher)
- npm or yarn

## Installation

### 1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd dinidu-hardware-ecommerce
\`\`\`

### 2. Backend Setup

\`\`\`bash
cd backend
npm install
\`\`\`

Create a `.env` file in the backend directory (already created, modify if needed):
\`\`\`env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/dinidu-hardware
JWT_SECRET=dinidu_hardware_jwt_secret_key_change_this_in_production_2024
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:5173
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
\`\`\`

### 3. Frontend Setup

\`\`\`bash
cd ../frontend
npm install
\`\`\`

### 4. Start MongoDB

Make sure MongoDB is running on your system:
\`\`\`bash
# On macOS (if installed via Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows
# Start MongoDB service from Services app or run mongod.exe
\`\`\`

### 5. Seed the Database

\`\`\`bash
cd backend
npm run seed
\`\`\`

This will create:
- Sample products
- Categories
- Admin user (email: admin@dinidu.com, password: admin123)
- Test users

### 6. Run the Application

#### Start Backend Server
\`\`\`bash
cd backend
npm run dev
# Server runs on http://localhost:5000
\`\`\`

#### Start Frontend Development Server
\`\`\`bash
cd frontend
npm run dev
# Frontend runs on http://localhost:5173
\`\`\`

## Default Login Credentials

### Admin Account
- Email: admin@dinidu.com
- Password: admin123

### Test User Account
- Email: john@example.com
- Password: password123

## API Endpoints

### Authentication
- POST `/api/users/register` - Register new user
- POST `/api/users/login` - Login user
- GET `/api/users/profile` - Get user profile (Private)
- PUT `/api/users/profile` - Update user profile (Private)

### Products
- GET `/api/products` - Get all products (with pagination, search, filter)
- GET `/api/products/:id` - Get single product
- GET `/api/products/featured` - Get featured products
- GET `/api/products/top` - Get top rated products
- POST `/api/products` - Create product (Admin)
- PUT `/api/products/:id` - Update product (Admin)
- DELETE `/api/products/:id` - Delete product (Admin)
- POST `/api/products/:id/reviews` - Create product review (Private)

### Orders
- POST `/api/orders` - Create new order (Private)
- GET `/api/orders/myorders` - Get user orders (Private)
- GET `/api/orders/:id` - Get order by ID (Private)
- GET `/api/orders` - Get all orders (Admin)
- PUT `/api/orders/:id/pay` - Update order to paid (Private)
- PUT `/api/orders/:id/deliver` - Update order to delivered (Admin)
- PUT `/api/orders/:id/status` - Update order status (Admin)
- PUT `/api/orders/:id/cancel` - Cancel order (Private)

### Categories
- GET `/api/categories` - Get all categories
- GET `/api/categories/:id` - Get category by ID
- GET `/api/categories/slug/:slug` - Get category by slug
- POST `/api/categories` - Create category (Admin)
- PUT `/api/categories/:id` - Update category (Admin)
- DELETE `/api/categories/:id` - Delete category (Admin)

### File Upload
- POST `/api/upload` - Upload single image (Admin)
- POST `/api/upload/multiple` - Upload multiple images (Admin)

## Project Structure

\`\`\`
dinidu-hardware-ecommerce/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── categoryController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   └── Category.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── uploadRoutes.js
│   ├── seeders/
│   │   └── seedDatabase.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── uploads/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service functions
│   │   ├── store/           # Redux store & slices
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── README.md
\`\`\`

## Development Notes

- Backend API runs on port 5000
- Frontend dev server runs on port 5173
- Vite proxy is configured to forward `/api` and `/uploads` requests to backend
- JWT tokens are stored in localStorage
- Cart items are persisted in localStorage

## Building for Production

### Backend
\`\`\`bash
cd backend
# Set NODE_ENV=production in .env
npm start
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm run build
# Build files will be in dist/ directory
\`\`\`

## Security Considerations

- Change JWT_SECRET in production
- Use environment variables for sensitive data
- Implement HTTPS in production
- Add rate limiting for authentication endpoints
- Sanitize user inputs
- Regular security audits

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Email notifications
- Advanced search with Elasticsearch
- Product recommendations
- Wishlist functionality
- Product comparison
- Live chat support
- Multi-language support
- Mobile app (React Native)

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.
