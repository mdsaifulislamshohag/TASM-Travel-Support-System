# TASM - Travel Agency Support Management System

A comprehensive MERN stack application designed for travel agencies to manage customer support tickets, developer profiles, and community interactions.

## 🌟 Project Overview

TASM (Travel Agency Support Management) is a full-stack web application that combines social networking features for developers with a robust ticket management system for travel agency customer support. The platform enables travel agencies to efficiently handle customer inquiries while maintaining a developer community for technical discussions and collaboration.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization** - Secure JWT-based authentication with role-based access control
- **Developer Profiles** - Complete profile management with experience, education, and GitHub integration
- **Support Ticket System** - Comprehensive ticket management for customer support
- **Social Posts & Comments** - Community-driven discussions and knowledge sharing
- **PDF Report Generation** - Automated monthly reports for completed tickets
- **Admin Dashboard** - Administrative controls for system management

### Key Modules
1. **Authentication System**
   - User registration and login
   - Role-based access (Admin, Developer, User)
   - JWT token management
   - Password encryption with bcrypt

2. **Profile Management**
   - Developer profile creation and editing
   - Experience and education tracking
   - GitHub repository integration
   - Avatar support with Gravatar

3. **Ticket Management System**
   - Ticket creation and status tracking
   - Support for multiple ticket states (opened, in_progress, completed)
   - Comment system for ticket discussions
   - PDF report generation for completed tickets

4. **Social Features**
   - Post creation and management
   - Comment and like functionality
   - Developer directory
   - Community interactions

## 🏗️ System Architecture

### Tech Stack
- **Frontend**: React 17, Redux, React Router v6
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Custom CSS with Bootstrap components
- **PDF Generation**: jsPDF with autoTable plugin

### Project Structure
```
TASM/
├── client/                 # React frontend application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   │   ├── admin/     # Admin dashboard components
│   │   │   ├── auth/      # Authentication components
│   │   │   ├── dashboard/ # User dashboard
│   │   │   ├── layout/    # Layout components (Navbar, Footer)
│   │   │   ├── posts/     # Post management
│   │   │   ├── profile/   # Profile components
│   │   │   └── routing/   # Route protection
│   │   ├── actions/       # Redux actions
│   │   ├── reducers/      # Redux reducers
│   │   └── utils/         # Utility functions
├── config/                # Configuration files
├── middleware/            # Express middleware
├── models/               # MongoDB/Mongoose models
├── routes/               # API routes
└── server.js             # Express server entry point
```

### Database Design

#### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, encrypted),
  role: String (required),
  avatar: String,
  date: Date (default: now)
}
```

#### Profile Model
```javascript
{
  user: ObjectId (ref: User),
  company: String,
  website: String,
  location: String,
  status: String (required),
  skills: [String] (required),
  bio: String,
  githubusername: String,
  experience: [ExperienceSchema],
  education: [EducationSchema],
  social: SocialSchema,
  date: Date (default: now)
}
```

#### Post Model
```javascript
{
  user: ObjectId (ref: User),
  text: String (required),
  name: String,
  avatar: String,
  likes: [LikeSchema],
  comments: [CommentSchema],
  date: Date (default: now)
}
```

## 🔧 API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /api/auth` - Authenticate user and get token
- `GET /api/auth` - Get authenticated user info

### User Routes (`/api/users`)
- `POST /api/users` - Register new user
- `GET /api/users` - Get all users (admin only)

### Profile Routes (`/api/profile`)
- `GET /api/profile/me` - Get current user's profile
- `POST /api/profile` - Create or update profile
- `GET /api/profile` - Get all profiles
- `GET /api/profile/user/:user_id` - Get profile by user ID
- `DELETE /api/profile` - Delete profile and user
- `PUT /api/profile/experience` - Add profile experience
- `DELETE /api/profile/experience/:exp_id` - Delete experience
- `PUT /api/profile/education` - Add profile education
- `DELETE /api/profile/education/:edu_id` - Delete education
- `GET /api/profile/github/:username` - Get GitHub repos

### Posts Routes (`/api/posts`)
- `POST /api/posts` - Create a post
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `DELETE /api/posts/:id` - Delete post
- `PUT /api/posts/like/:id` - Like/unlike post
- `POST /api/posts/comment/:id` - Add comment to post
- `DELETE /api/posts/comment/:id/:comment_id` - Delete comment

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Environment Setup
1. Clone the repository:
```bash
git clone https://github.com/mdsaifulislamshohag/TASM-Project-v3.git
cd TASM-Project-v3
```

2. Install server dependencies:
```bash
npm install
```

3. Install client dependencies:
```bash
cd client
npm install
cd ..
```

4. Configure environment variables:
Create a `config/default.json` file:
```json
{
  "mongoURI": "your_mongodb_connection_string",
  "jwtSecret": "your_jwt_secret"
}
```

For production, create `config/production.json`:
```json
{
  "mongoURI": "your_production_mongodb_uri",
  "jwtSecret": "your_production_jwt_secret"
}
```

### Running the Application

#### Development Mode
```bash
# Run both client and server concurrently
npm run dev

# Run server only
npm run server

# Run client only
npm run client
```

#### Production Mode
```bash
# Build client for production
cd client
npm run build
cd ..

# Start production server
npm start
```

The application will be available at:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

## 📱 User Interface

### Landing Page
- Hero section with travel agency branding
- Call-to-action buttons for registration and login
- Responsive design for all device types

### Dashboard Views
- **User Dashboard**: Profile management, experience/education tracking
- **Admin Dashboard**: System administration and user management
- **Developer Directory**: Browse and connect with other developers

### Ticket Management
- Ticket creation form with status tracking
- Visual status indicators (color-coded)
- PDF report generation for completed tickets
- Comment system for ticket discussions

### Social Features
- Post creation and editing
- Like and comment functionality
- Real-time updates with Redux state management

## 🔐 Security Features

- **Authentication**: JWT-based secure authentication
- **Password Security**: bcrypt encryption for password hashing
- **Input Validation**: express-validator for request validation
- **Route Protection**: Private routes with authentication middleware
- **CORS Configuration**: Secure cross-origin resource sharing
- **XSS Protection**: Input sanitization and validation

## 📊 Reporting & Analytics

### PDF Report Generation
- Monthly ticket completion reports
- Automated report formatting with jsPDF
- Custom styling and branding
- Date-based file naming convention

### Ticket Analytics
- Status-based filtering and categorization
- Visual status indicators
- Completion tracking and metrics

## 🚀 Deployment

### Heroku Deployment
The application is configured for Heroku deployment with:
- `heroku-postbuild` script for client build
- Production environment configuration
- Static file serving in production mode

### Deployment Steps
1. Create Heroku application
2. Set environment variables in Heroku config
3. Connect GitHub repository
4. Enable automatic deployments
5. Deploy application

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Md. Saiful Islam Shohag** - *Initial work* - [mdsaifulislamshohag](https://github.com/mdsaifulislamshohag)
- **Original DevConnector Template** - *Base structure* - Brad Traversy

## 🙏 Acknowledgments

- Brad Traversy for the original DevConnector template
- React and Redux communities for excellent documentation
- MongoDB and Express.js teams for robust backend solutions
- jsPDF library for PDF generation capabilities

## 📞 Support

For support and questions, please contact:
- Email: md.saifulislamshohag@example.com
- GitHub Issues: [Project Issues](https://github.com/mdsaifulislamshohag/TASM-Project-v3/issues)

---

**TASM - Travel Agency Support Management System** - Bridging the gap between customer support and developer communities in the travel industry.