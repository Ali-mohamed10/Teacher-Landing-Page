# Teacher Management System

A modern, responsive teacher management application built with React, Vite, and Firebase. This application provides a comprehensive platform for managing teacher-related activities with secure admin authentication and real-time data synchronization.

![Application Screenshot](public/Screenshot.png)

## ✨ Features

- 🎯 **Modern UI/UX** - Clean, responsive design built with Tailwind CSS
- 🔐 **Secure Authentication** - Admin login system with protected routes
- 📊 **Dashboard Analytics** - Comprehensive admin dashboard for data management
- 🚀 **Real-time Updates** - Firebase integration for real-time data synchronization
- 📱 **Mobile Responsive** - Fully responsive design that works on all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **Frontend**: React 19.2.3 with Vite 7.3.0
- **Styling**: Tailwind CSS 4.1.18
- **Routing**: React Router DOM 7.11.0
- **Backend**: Firebase 12.7.0 (Authentication & Firestore)
- **Icons**: React Icons 5.5.0
- **Development**: ESLint with React-specific configurations

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project configuration

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd teacher
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Firebase**

   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore Database
   - Copy your Firebase configuration to the project

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
teacher/
├── public/
│   └── Screenshot.png          # Application screenshot
├── src/
│   ├── components/             # Reusable UI components
│   ├── context/               # React context providers
│   ├── pages/                  # Page components
│   │   ├── admin/             # Admin-specific pages
│   │   └── Home.jsx           # Landing page
│   └── App.jsx                # Main application component
├── .firebase/                  # Firebase configuration
├── dist/                      # Build output
└── package.json               # Project dependencies
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Authentication

The application includes a secure authentication system:

- **Admin Access**: Protected admin dashboard at `/admin/dashboard`
- **Login Page**: Secure login form at `/admin/login`
- **Route Protection**: All admin routes are protected with authentication guards

## 🌟 Key Components

- **Home Page**: Landing page with overview of the application
- **Admin Dashboard**: Comprehensive management interface
- **Protected Routes**: Secure routing implementation
- **Authentication Context**: Centralized auth state management

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:

- Desktop computers
- Tablets
- Mobile devices

## 🔧 Configuration

### Firebase Configuration

Update your Firebase configuration in the appropriate files:

- Authentication settings in Firebase Console
- Firestore rules and indexes
- Environment variables for API keys

### Build Configuration

The project uses Vite for optimal build performance:

- Fast HMR (Hot Module Replacement)
- Optimized production builds
- Modern JavaScript features

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review the code comments

---

Built with ❤️ using React, Vite, and Firebase
