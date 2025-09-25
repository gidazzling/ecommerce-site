# Full-Stack E-commerce Application

A beautiful, fully functional e-commerce web application built with React, TypeScript, Node.js, Express, and MongoDB.

## 🌟 Features

### Frontend
- **Modern React Architecture**: Built with React 18, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first design that works perfectly on all devices
- **Product Browsing**: Browse products without signing up
- **Advanced Search & Filtering**: Search products by name and filter by category
- **Product Details**: Detailed product modals with images and specifications
- **Featured Products**: Highlight special products
- **Dynamic Banners**: Customizable hero banners with call-to-action buttons

### Backend
- **RESTful API**: Clean, well-structured API endpoints
- **MongoDB Integration**: Robust data storage with Mongoose ODM
- **Data Validation**: Comprehensive input validation and error handling
- **Authentication**: Secure JWT-based admin authentication
- **CORS & Security**: Proper CORS setup and security headers

### Admin Panel
- **Secure Login**: Password-protected admin access
- **Product Management**: Full CRUD operations for products
- **Banner Management**: Create and manage hero banners
- **Real-time Updates**: Changes reflect immediately on the frontend
- **Form Validation**: Comprehensive form validation with error messages
- **Image Management**: URL-based image handling for products and banners

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ecommerce-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   
   **Option A: Local MongoDB**
   - Install MongoDB locally
   - The default connection string `mongodb://localhost:27017/ecommerce` will work
   
   **Option B: MongoDB Atlas (Recommended)**
   - Create a free account at [MongoDB Atlas](https://cloud.mongodb.com)
   - Create a new cluster
   - Get your connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/ecommerce`)

4. **Configure Environment Variables**
   ```bash
   # The .env file is already created with default values
   # Update the MongoDB connection string in .env file:
   MONGODB_URI=your-mongodb-connection-string-here
   
   # Optionally, change the admin credentials:
   ADMIN_USERNAME=your-admin-username
   ADMIN_PASSWORD=your-secure-password
   ```

5. **Start the application**
   ```bash
   # Start both frontend and backend together
   npm run dev:full
   
   # Or start them separately:
   # Terminal 1: Backend server
   npm run server
   
   # Terminal 2: Frontend development server
   npm run dev
   ```

6. **Access the application**
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:5000
   - **API Health Check**: http://localhost:5000/api/health

## 🔧 Configuration

### Environment Variables

The application uses the following environment variables (in `.env` file):

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ecommerce

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123

# Server Config
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Frontend API URL
VITE_API_URL=http://localhost:5000/api
```

### Default Admin Credentials
- **Username**: `admin`
- **Password**: `admin123`

⚠️ **Important**: Change these credentials in production!

## 📚 API Documentation

### Public Endpoints

#### Products
- `GET /api/products` - Get all products (with optional query parameters)
  - `?category=electronics` - Filter by category
  - `?featured=true` - Get only featured products
  - `?search=keyword` - Search in product names and descriptions
  - `?page=1&limit=12` - Pagination

- `GET /api/products/:id` - Get single product
- `GET /api/products/meta/categories` - Get all available categories

#### Banners
- `GET /api/banners` - Get all active banners

#### Health
- `GET /api/health` - API health check

### Admin Endpoints (Require Authentication)

#### Authentication
- `POST /api/admin/login` - Admin login
- `GET /api/admin/verify` - Verify admin token

#### Product Management
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

#### Banner Management
- `GET /api/banners/admin` - Get all banners (including inactive)
- `POST /api/banners` - Create new banner
- `PUT /api/banners/:id` - Update banner
- `DELETE /api/banners/:id` - Delete banner

## 🗄️ Database Schema

### Product Model
```javascript
{
  name: String (required, max 100 chars)
  price: Number (required, min 0)
  description: String (required, max 1000 chars)
  imageURL: String (required, valid image URL)
  category: String (required, enum: electronics, clothing, books, home, sports, beauty, toys, other)
  featured: Boolean (default: false)
  inStock: Boolean (default: true)
  stock: Number (default: 0, min 0)
  createdAt: Date
  updatedAt: Date
}
```

### Banner Model
```javascript
{
  title: String (required, max 100 chars)
  subtitle: String (optional, max 200 chars)
  description: String (optional, max 500 chars)
  imageURL: String (required, valid image URL)
  buttonText: String (default: "Shop Now", max 50 chars)
  buttonLink: String (default: "#products")
  isActive: Boolean (default: true)
  order: Number (default: 0)
  createdAt: Date
  updatedAt: Date
}
```

## 🎨 Customization

### Adding New Product Categories
1. Update the category enum in `server/models/Product.js`
2. Add the new category to the options array in frontend components:
   - `src/components/ProductGrid.tsx`
   - `src/components/admin/ProductManager.tsx`
   - `src/components/admin/ProductForm.tsx`

### Styling & Theming
The application uses Tailwind CSS for styling. Key design tokens:
- **Primary**: Blue (#3B82F6)
- **Secondary**: Emerald (#10B981)
- **Accent**: Orange (#F97316)
- **Font**: System font stack
- **Spacing**: 8px grid system

### Image Handling
The application uses URL-based image handling. For production, consider:
- Setting up cloud storage (AWS S3, Cloudinary, etc.)
- Implementing image upload functionality
- Adding image optimization and resizing

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to your hosting provider
3. Set environment variables in your hosting dashboard

### Backend (Railway/Heroku/DigitalOcean)
1. Set up MongoDB Atlas (required for production)
2. Configure environment variables on your hosting platform
3. Deploy the server code
4. Update the frontend's `VITE_API_URL` to point to your backend

### Environment Variables for Production
```env
MONGODB_URI=your-atlas-connection-string
JWT_SECRET=your-super-secure-jwt-secret-256-bits-long
ADMIN_USERNAME=your-secure-admin-username
ADMIN_PASSWORD=your-very-secure-admin-password
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com
```

## 🛠️ Development

### Project Structure
```
├── src/                    # Frontend React application
│   ├── components/         # React components
│   │   ├── ui/            # Reusable UI components
│   │   ├── admin/         # Admin panel components
│   │   └── layout/        # Layout components
│   ├── services/          # API service layer
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript type definitions
│   └── config/            # Configuration files
├── server/                 # Backend Express application
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── middleware/        # Express middleware
│   └── index.js           # Server entry point
├── public/                # Static assets
└── README.md             # This file
```

### Adding New Features

#### Adding a New API Endpoint
1. Create the route in `server/routes/`
2. Add the endpoint to `src/config/api.ts`
3. Add service method in `src/services/api.ts`
4. Use the service in React components

#### Adding New UI Components
1. Create component in appropriate directory under `src/components/`
2. Follow existing patterns for props and styling
3. Export from component directory index if needed

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check your connection string in `.env`
   - Ensure MongoDB is running (if using local)
   - Check network access (if using Atlas)

2. **CORS Issues**
   - Verify `CLIENT_URL` in `.env` matches your frontend URL
   - Check if backend is running on correct port

3. **Images Not Loading**
   - Ensure image URLs are valid and accessible
   - Check if images support CORS (for external URLs)

4. **Admin Login Not Working**
   - Verify admin credentials in `.env`
   - Check browser console for error messages

### Development Tips
- Use browser developer tools to debug API calls
- Check server logs for backend errors
- Use MongoDB Compass to inspect database contents
- Test API endpoints with tools like Postman or Thunder Client

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Happy coding! 🎉**

For questions or support, please open an issue in the repository.