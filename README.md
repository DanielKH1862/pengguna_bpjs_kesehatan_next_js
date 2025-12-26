# 🏥 SIMA BPJS - Healthcare Registration System

```
╔═══════════════════════════════════════════════════════════════╗
║          SISTEM INFORMASI MANAJEMEN ASURANSI BPJS            ║
║            Indonesian National Health Insurance               ║
║                  Healthcare Registration Platform             ║
╚═══════════════════════════════════════════════════════════════╝
```

> A comprehensive healthcare registration and management system for BPJS Kesehatan (Indonesian National Health Insurance) users. Built with modern web technologies for secure, efficient, and user-friendly healthcare administration.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.3-black?style=flat-square&logo=nextjs)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.1.0-61dafb?style=flat-square&logo=react)](https://reactjs.org)
[![.NET](https://img.shields.io/badge/.NET-9-512BD4?style=flat-square&logo=dotnet)](https://dotnet.microsoft.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🏗️ System Architecture](#-system-architecture)
- [🚀 Quick Start](#-quick-start)
- [📦 Tech Stack](#-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🔐 Security Features](#-security-features)
- [📚 Core Components](#-core-components)
- [🔌 API Integration](#-api-integration)
- [🧪 Testing & Documentation](#-testing--documentation)
- [🛠️ Available Scripts](#-available-scripts)
- [📖 Learn More](#-learn-more)
- [🤝 Contributing](#-contributing)

---

## ✨ Features

### 👤 User Authentication & Management
- ✅ User registration with email verification
- ✅ Secure login/logout functionality
- ✅ Password reset and recovery
- ✅ JWT-based session management
- ✅ Account lockout protection

### 🏥 BPJS Healthcare Services
- ✅ Add and manage BPJS cards
- ✅ View BPJS membership details
- ✅ Complete personal healthcare data
- ✅ Participant type selection
- ✅ Payment class management

### 🏨 Healthcare Facility Integration
- ✅ Healthcare facility (Faskes) selection
- ✅ Facility information lookup
- ✅ Location-based facility search

### 📋 Claims Management
- ✅ Medical claim submission
- ✅ Claim status tracking
- ✅ Claim history view

### 💬 Customer Support
- ✅ Complaint/Aduan submission system
- ✅ In-app chat support
- ✅ Issue status monitoring

### 📊 Admin Dashboard
- ✅ User management
- ✅ BPJS data administration
- ✅ Claim oversight
- ✅ System monitoring
- ✅ Activity logging

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND LAYER                         │
│  Next.js 15 + React 19 (App Router) + Tailwind CSS         │
├──────────────────────────────────────────────────────────────┤
│                      API GATEWAY                            │
│  REST API with JWT Authentication & Rate Limiting           │
├──────────────────────────────────────────────────────────────┤
│                      BACKEND LAYER                          │
│  .NET 9 Web API with EF Core & MySQL Database              │
├──────────────────────────────────────────────────────────────┤
│                    DATABASE LAYER                           │
│  MySQL Database with Comprehensive Schema                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**
- **.NET 9 SDK** (for backend development)
- **MySQL 8.0+** (for database)
- **Git**

### Frontend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bpjs_kesehatan_pengguna
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Backend Setup

1. **Navigate to API directory**
   ```bash
   cd sima_Bpjs_api
   ```

2. **Configure environment variables**
   ```bash
   # Create .env or use existing appsettings.json
   SIMA_DB_CONNECTION="your-mysql-connection-string"
   SIMA_JWT_SECRET="your-jwt-secret-key"
   ALLOWED_ORIGINS="http://localhost:3000"
   ```

3. **Run migrations (if needed)**
   ```bash
   # Import database schema
   mysql -u root -p < database/sima_bpjs.sql
   ```

4. **Start the API server**
   ```bash
   dotnet run
   ```
   
   API will be available at [https://localhost:5001](https://localhost:5001)

---

## 📦 Tech Stack

### Frontend Stack

| Technology | Version | Purpose |
|------------|---------|----------|
| **Next.js** | 15.5.3 | React framework with App Router |
| **React** | 19.1.0 | UI library |
| **React DOM** | 19.1.0 | React rendering |
| **Tailwind CSS** | 4 | Utility-first CSS framework |
| **PostCSS** | Latest | CSS transformation |
| **ESLint** | 9 | Code linting |
| **react-to-print** | 3.1.1 | Document printing |
| **Geist Font** | 1.5.1 | Custom font family |

### Backend Stack

| Technology | Version | Purpose |
|------------|---------|----------|
| **.NET** | 9 | Web framework |
| **Entity Framework Core** | Latest | ORM |
| **MySQL** | 8.0+ | Database |
| **JWT Bearer** | Latest | Authentication |
| **Serilog** | Latest | Structured logging |
| **AspNetCoreRateLimit** | Latest | Rate limiting |

---

## 📁 Project Structure

```
bpjs_kesehatan_pengguna/
│
├── app/                              # Next.js application directory
│   ├── components/                   # Reusable React components
│   │   ├── Header.js                # Navigation header
│   │   ├── ProgressBar.js           # Multi-step form progress
│   │   ├── PersonalInformation.js   # User data input
│   │   ├── ParticipantTypeSelection.js
│   │   ├── PaymentClassSelection.js
│   │   ├── FaskesSelection.js       # Healthcare facility picker
│   │   ├── ReviewAndConfirmation.js # Final review
│   │   ├── SuccessScreen.js         # Success confirmation
│   │   └── AduanKomplainChatButton.js
│   ├── contexts/
│   │   └── AuthContext.js           # Authentication state management
│   ├── add_bpjs/                    # Add BPJS card flow
│   ├── bpjs_card/                   # View BPJS card details
│   ├── completely_data/             # Complete user data
│   ├── aduan_komplain/              # Complaint submission
│   ├── login/                       # Login page
│   ├── register/                    # Registration page
│   ├── forgot_password/             # Password recovery
│   ├── dashboard/                   # User/Admin dashboard
│   ├── page.js                      # Home page
│   ├── layout.js                    # Root layout
│   ├── RootLayoutClient.js          # Client-side layout wrapper
│   └── globals.css                  # Global styles
│
├── sima_Bpjs_api/                   # .NET 9 Backend API
│   ├── Controllers/                 # API endpoints
│   │   ├── AuthController.cs        # Authentication endpoints
│   │   ├── UserController.cs        # User management
│   │   ├── BpjsController.cs        # BPJS operations
│   │   ├── KtpKkController.cs       # ID card integration
│   │   ├── FaskesController.cs      # Healthcare facilities
│   │   ├── KlaimController.cs       # Claim management
│   │   ├── AduanController.cs       # Complaints
│   │   ├── AdminController.cs       # Admin operations
│   │   ├── LoginActivityController.cs
│   │   └── PembayaranController.cs  # Payments
│   ├── Models/                      # Data models
│   │   ├── User.cs, Bpjs.cs, KtpKk.cs, etc.
│   │   └── DTOs/                    # Data transfer objects
│   ├── Data/
│   │   └── AppDbContext.cs          # EF Core database context
│   ├── Validators/
│   │   └── PasswordValidator.cs     # Password validation logic
│   ├── database/
│   │   └── sima_bpjs.sql            # Database schema
│   ├── dokumentasi/                 # Comprehensive API docs
│   │   ├── API_CRUD_DOCUMENTATION.md
│   │   ├── SECURITY_IMPLEMENTATION_GUIDE.md
│   │   ├── SIMA_BPJS_USER_TESTING.postman_collection.json
│   │   └── ... (other guides)
│   ├── Program.cs                   # Application startup
│   ├── appsettings.json             # Configuration
│   └── sima_Bpjs_api.csproj        # Project file
│
├── dokumentasi/                     # Project documentation
├── package.json                     # Frontend dependencies
├── next.config.mjs                  # Next.js configuration
├── tailwind.config.js               # Tailwind CSS config
├── eslint.config.mjs                # ESLint configuration
└── README.md                        # This file
```

---

## 🔐 Security Features

### Authentication & Authorization
- ✅ **JWT Tokens** - Secure token-based authentication
- ✅ **Refresh Tokens** - Token renewal mechanism
- ✅ **Password Hashing** - PBKDF2 with SHA-256
- ✅ **Account Lockout** - Protection against brute force
- ✅ **Rate Limiting** - IP-based request throttling
  - Login: 5 attempts/minute, 20/hour
  - Register: 3 attempts/hour
  - General API: 100 requests/minute

### Security Headers
- ✅ **X-Content-Type-Options** - Prevent MIME sniffing
- ✅ **X-Frame-Options** - Prevent clickjacking (DENY)
- ✅ **HSTS** - Force HTTPS connections
- ✅ **CSP** - Content Security Policy
- ✅ **Permissions-Policy** - Restrict browser features
- ✅ **Referrer-Policy** - Control referrer information

### Data Protection
- ✅ **HTTPS/TLS** - Encrypted communication
- ✅ **CORS** - Cross-Origin Resource Sharing
- ✅ **Environment Variables** - Secure configuration
- ✅ **SQL Injection Prevention** - Parameterized queries via EF Core
- ✅ **XSS Protection** - Input validation & output encoding

### Logging & Monitoring
- ✅ **Serilog** - Structured logging
- ✅ **Request Logging** - HTTP request/response tracking
- ✅ **Error Logging** - Comprehensive error tracking
- ✅ **Login Activity** - User login/logout logging
- ✅ **File Rotation** - 30-day log retention

---

## 📚 Core Components

### 🔑 Authentication Components

**AuthContext.js** - Global authentication state management
- User login/logout
- Token management
- Session handling
- Role-based access control

### 📋 Form Components

| Component | Purpose |
|-----------|----------|
| **PersonalInformation** | Collect user personal data (name, email, phone) |
| **ParticipantTypeSelection** | Choose BPJS participant type |
| **PaymentClassSelection** | Select payment class (I/II/III) |
| **FaskesSelection** | Select primary healthcare facility |
| **ReviewAndConfirmation** | Review and confirm submitted data |

### 🎨 UI Components

| Component | Purpose |
|-----------|----------|
| **Header** | Navigation and branding |
| **ProgressBar** | Multi-step form progress indicator |
| **SuccessScreen** | Success confirmation display |
| **AduanKomplainChatButton** | In-app support chat button |

---

## 🔌 API Integration

### Base URL
```
Development: https://localhost:5001
Production: https://api.bpjs.example.com
```

### Key Endpoints

#### Authentication
```
POST   /api/auth/register          - Register new user
POST   /api/auth/login             - User login
POST   /api/auth/refresh           - Refresh JWT token
POST   /api/auth/logout            - User logout
```

#### User Management
```
GET    /api/user/{id}              - Get user details
PUT    /api/user/{id}              - Update user profile
GET    /api/user/profile           - Get current user
DELETE /api/user/{id}              - Delete user account
```

#### BPJS Services
```
GET    /api/bpjs/{id}              - Get BPJS details
GET    /api/bpjs/user/{userId}     - Get user's BPJS
POST   /api/bpjs                   - Add BPJS card
PUT    /api/bpjs/{id}              - Update BPJS
DELETE /api/bpjs/{id}              - Remove BPJS
```

#### Healthcare Facilities
```
GET    /api/faskes                 - List all facilities
GET    /api/faskes/{id}            - Get facility details
GET    /api/faskes/search           - Search facilities
```

#### Claims Management
```
GET    /api/klaim                  - List all claims
POST   /api/klaim                  - Submit new claim
GET    /api/klaim/{id}             - Get claim details
PUT    /api/klaim/{id}             - Update claim
```

#### Complaints
```
GET    /api/aduan                  - List complaints
POST   /api/aduan                  - Submit complaint
GET    /api/aduan/{id}             - Get complaint details
PUT    /api/aduan/{id}             - Update complaint status
```

For detailed API documentation, see the [Postman Collection](./sima_Bpjs_api/dokumentasi/SIMA_BPJS_USER_TESTING.postman_collection.json)

---

## 🧪 Testing & Documentation

### Documentation Files

- 📄 **API Documentation** - `/sima_Bpjs_api/dokumentasi/API_CRUD_DOCUMENTATION.md`
- 🔒 **Security Guide** - `/sima_Bpjs_api/dokumentasi/SECURITY_IMPLEMENTATION_GUIDE.md`
- 🚀 **Quick Start** - `/sima_Bpjs_api/dokumentasi/QUICK_START.md`
- 🧪 **Testing Guide** - `/sima_Bpjs_api/dokumentasi/README_TESTING.md`
- 📮 **Postman Collection** - `/sima_Bpjs_api/dokumentasi/SIMA_BPJS_USER_TESTING.postman_collection.json`

### Test Credentials

**Admin Account**
```
Username: admin_bpjs
Password: Admin@BPJS2024!
Role: ADMIN
```

For additional test credentials, see `/sima_Bpjs_api/dokumentasi/USER_TEST_CREDENTIALS.md`

### Running Tests

```bash
# Backend unit tests
cd sima_Bpjs_api
dotnet test

# Frontend linting
cd ..
npm run lint

# API testing with Postman
# Import SIMA_BPJS_USER_TESTING.postman_collection.json
```

---

## 🛠️ Available Scripts

### Frontend Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

### Backend Scripts

```bash
# Run development server
dotnet run

# Build project
dotnet build

# Run tests
dotnet test

# Watch mode
dotnet watch run

# Setup environment (PowerShell)
.\setup-environment.ps1

# Setup login activity
.\setup_login_activity.ps1
```

---

## 📖 Learn More

### Official Documentation
- [Next.js Documentation](https://nextjs.org/docs) - Learn Next.js features
- [React Documentation](https://react.dev) - React API reference
- [Tailwind CSS Docs](https://tailwindcss.com/docs) - CSS utility guide
- [.NET Documentation](https://docs.microsoft.com/dotnet) - .NET API reference
- [Entity Framework Core](https://docs.microsoft.com/ef/core) - ORM documentation

### Project-Specific Guides
- 🔐 [Security Setup Guide](./sima_Bpjs_api/dokumentasi/SECURITY_IMPLEMENTATION_GUIDE.md)
- 📚 [API Documentation Index](./sima_Bpjs_api/dokumentasi/INDEX.md)
- 🚀 [Admin Quick Start](./sima_Bpjs_api/dokumentasi/ADMIN_QUICK_START.md)
- 🧪 [Testing Documentation](./sima_Bpjs_api/dokumentasi/TESTING_DOCUMENTATION_INDEX.md)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation as needed

3. **Test your changes**
   ```bash
   npm run lint        # Frontend
   dotnet build        # Backend
   ```

4. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```

5. **Push to your branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**

---

## 📄 License

This project is proprietary and confidential. Unauthorized copying or distribution is prohibited.

---

## 📞 Support

For issues, questions, or suggestions:

- 📧 **Email**: support@bpjs-example.com
- 💬 **In-App Chat**: Use the chat support feature
- 📝 **Issues**: Open an issue in the repository
- 📚 **Documentation**: Check the `/dokumentasi` folder

---

## 🎯 Roadmap

- [ ] Mobile app support
- [ ] Enhanced AI-powered chat support
- [ ] Advanced analytics dashboard
- [ ] Payment gateway integration
- [ ] Multi-language support (i18n)
- [ ] Push notifications
- [ ] Offline mode support

---

<div align="center">

**Made with ❤️ for BPJS Kesehatan**

```
╔════════════════════════════════════════════════════════╗
║  Improving Healthcare Access for Indonesian Citizens   ║
╚════════════════════════════════════════════════════════╝
```

</div>
