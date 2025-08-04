# Australian Engineering Solutions

A comprehensive mechanical engineering website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring a modern, responsive design and full admin functionality.

## 🏗️ Features

### Frontend Features
- **Modern Responsive Design** - Optimized for all devices
- **Interactive Hero Section** - Animated particles and engineering elements
- **Service Showcase** - Mechanical engineering services with detailed descriptions
- **Portfolio Gallery** - Project showcase with filtering capabilities
- **Team Section** - Expert team member profiles
- **Blog System** - Technical articles and industry insights
- **Contact Forms** - Multiple contact options with email integration
- **Visitor Analytics** - Track website visitors and engagement
- **SEO Optimized** - Meta tags, structured data, and performance optimized

### Backend Features
- **RESTful API** - Complete CRUD operations for all entities
- **Authentication System** - JWT-based admin authentication
- **File Upload** - Cloudinary integration for image management
- **Email Integration** - Nodemailer for contact form notifications
- **Database Management** - MongoDB with Mongoose ODM
- **Security** - Helmet, CORS, input validation
- **Performance** - Compression, caching, optimization

### Admin Panel Features
- **Dashboard** - Analytics and overview
- **Content Management** - CRUD operations for all content
- **Media Management** - File upload and organization
- **User Management** - Admin user controls
- **Analytics** - Visitor tracking and statistics
- **Email Management** - Contact form submissions

## 🛠️ Technology Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Navigation
- **AOS** - Scroll animations
- **React Icons** - Icon library
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **React Hot Toast** - Notifications
- **Framer Motion** - Animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Multer** - File uploads
- **Cloudinary** - Cloud storage
- **Nodemailer** - Email service

### Development Tools
- **Concurrently** - Run multiple commands
- **Nodemon** - Development server
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
Australian Engineering Solutions/
├── client/                 # React frontend
│   ├── public/            # Static files
│   └── src/
│       ├── components/    # Reusable components
│       │   ├── layout/    # Header, Footer
│       │   └── sections/  # Page sections
│       ├── pages/         # Page components
│       │   └── admin/     # Admin pages
│       └── utils/         # Utility functions
├── config/                # Configuration files
├── middleware/            # Express middleware
├── models/                # MongoDB models
├── routes/                # API routes
├── uploads/               # File uploads
├── server.js             # Main server file
└── package.json          # Dependencies
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Cloudinary account
- Email service (Gmail recommended)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "Australian Engineering Solutions"
```

### 2. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
# Server Configuration
NODE_ENV=development
PORT=5000

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/australian-engineering-solutions

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Admin Configuration
ADMIN_EMAIL=admin@australianengineeringsolutions.com
ADMIN_PASSWORD=admin123
```

### 4. Start Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start separately
npm run server    # Backend only
npm run client    # Frontend only
```

## 📊 Database Models

### Services
- Mechanical Design & Engineering
- HVAC & Building Systems
- Simulation & Analysis
- Prototyping & Visualization
- Software & Training
- Operational Consulting

### Projects
- Mechanical Design
- HVAC Systems
- Product Development
- Simulation & Analysis
- Prototyping
- Process Improvement

### Team Members
- Mechanical Design
- HVAC Engineering
- Simulation & Analysis
- Project Management
- Quality Assurance
- Research & Development

### Blog Posts
- Mechanical Design
- HVAC Systems
- Simulation & Analysis
- Industry Insights
- Technology Trends
- Case Studies
- Best Practices

## 🎨 Design Features

### Color Palette
- **Primary**: Deep Blue (#1e3a8a)
- **Secondary**: Engineering Red (#dc2626)
- **Accent**: Safety Orange (#f59e0b)
- **Success**: Green (#059669)
- **Warning**: Yellow (#d97706)

### Typography
- **Primary Font**: Inter
- **Heading Font**: Poppins
- **Responsive**: Clamp functions for fluid typography

### Animations
- **AOS**: Scroll-triggered animations
- **CSS Animations**: Hover effects and transitions
- **Particle Effects**: Hero section animations
- **Loading States**: Smooth loading transitions

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:slug` - Get service by slug
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:slug` - Get project by slug
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Team
- `GET /api/team` - Get all team members
- `GET /api/team/featured` - Get featured team members
- `POST /api/team` - Create team member (admin)
- `PUT /api/team/:id` - Update team member (admin)
- `DELETE /api/team/:id` - Delete team member (admin)

### Blog
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/featured` - Get featured blog posts
- `GET /api/blog/:slug` - Get blog post by slug
- `POST /api/blog` - Create blog post (admin)
- `PUT /api/blog/:id` - Update blog post (admin)
- `DELETE /api/blog/:id` - Delete blog post (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `PUT /api/contact/:id` - Update contact (admin)
- `DELETE /api/contact/:id` - Delete contact (admin)

### Visitors
- `POST /api/visitors` - Track visitor
- `GET /api/visitors` - Get all visitors (admin)
- `GET /api/visitors/stats` - Get visitor statistics (admin)

### Upload
- `POST /api/upload` - Upload file (admin)
- `DELETE /api/upload/:public_id` - Delete file (admin)

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)
1. Build the project: `npm run build`
2. Deploy the `client/build` folder

### Backend Deployment (Heroku/Railway)
1. Set environment variables
2. Deploy the root directory
3. Configure MongoDB connection

### Environment Variables for Production
```env
NODE_ENV=production
MONGO_URI=your_production_mongodb_uri
JWT_SECRET=your_production_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
EMAIL_HOST=your_email_host
EMAIL_PORT=your_email_port
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_password
```

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🔒 Security Features

- **JWT Authentication** - Secure admin access
- **Password Hashing** - Bcrypt encryption
- **Input Validation** - Express-validator
- **CORS Protection** - Cross-origin security
- **Helmet Security** - HTTP headers protection
- **Rate Limiting** - API protection
- **XSS Protection** - Input sanitization

## 📈 Performance Optimization

- **Image Optimization** - Cloudinary transformations
- **Code Splitting** - React lazy loading
- **Compression** - Gzip compression
- **Caching** - Browser and server caching
- **Minification** - Production build optimization
- **CDN** - Cloudinary for media delivery

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Email: info@australianengineeringsolutions.com
- Phone: +61 412 345 678

## 🔄 Updates

### Version 1.0.0
- Initial release
- Complete MERN stack implementation
- Admin panel functionality
- Responsive design
- SEO optimization
- Performance optimization

---

**Australian Engineering Solutions** - Leading mechanical engineering services in Australia