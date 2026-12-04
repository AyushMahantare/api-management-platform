# 🚀 ApiPilot – API Management & Usage Analytics Platform

**Your APIs. One Control Center.**

ApiPilot is a full-stack API Management Platform built to help developers create, manage, secure, and monitor their APIs through a centralized dashboard.

It provides API key management, JWT-based authentication, usage analytics, rate limiting, and API monitoring through an interactive React dashboard.

---

## 📌 Project Overview

Managing multiple APIs can become difficult when authentication, access control, usage tracking, and monitoring are handled separately.

ApiPilot brings these capabilities together into one platform.

Users can register, authenticate, register their APIs, generate API keys, manage access, configure rate limits, and monitor API usage through a centralized dashboard.

---

## ✨ Key Features

### 🔐 Authentication & Security
- User registration and login.
- JWT-based authentication.
- Secure password hashing using BCrypt.
- Protected routes and authenticated API requests.
- API key authentication for consumer endpoints.
- API keys stored as secure hashes instead of plain-text values.

### 🔑 API Management
- Register and manage APIs.
- View registered APIs.
- Update API information.
- Activate or deactivate APIs.
- Generate API keys for registered APIs.

### 🗝️ API Key Management
- Generate API keys.
- View generated API keys.
- Activate and deactivate keys.
- Revoke API keys.
- Configure key expiration.
- Validate API keys before allowing access.

### 📊 Analytics Dashboard
- API usage overview.
- API-specific analytics.
- Daily usage information.
- Top APIs.
- API request logs.

### ⚡ Rate Limiting
- Configure request limits for individual APIs.
- Control the number of requests within a time window.
- Prevent excessive API requests.

### 👤 User Profile & Settings
- View and update profile information.
- Manage dashboard preferences.
- Switch between dark and light themes.
- Configure account settings.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- Lucide React

### Backend
- Java 21
- Spring Boot 3.5
- Spring Security
- Spring Data JPA
- Hibernate
- JWT
- Maven
- BCrypt

### Database
- MySQL 8

### Development Tools
- Eclipse / Spring Tools
- Visual Studio Code
- MySQL Workbench
- Postman
- Git & GitHub

---

## 🏗️ Project Architecture

```text
ApiPilot/
│
├── backend/
│   ├── src/
│   │   └── com/apimanagement/
│   │       ├── config/
│   │       ├── controller/
│   │       ├── dto/
│   │       ├── entity/
│   │       ├── exception/
│   │       ├── repository/
│   │       ├── security/
│   │       └── service/
│   │
│   ├── resources/
│   │   └── application.example.properties
│   │
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   │
│   └── package.json
│
├── screenshots/
│   ├── Dashboard.png
│   ├── Endpoits.png
│   ├── apiKeys.png
│   ├── Usage.png
│   ├── RateLImit.png
│   └── Profile.png
│
└── README.md
```

The backend follows a layered architecture:

- **Controller:** Handles incoming HTTP requests.
- **Service:** Contains business logic.
- **Repository:** Handles database operations.
- **Entity:** Represents database tables.
- **DTO:** Transfers data between the frontend and backend.
- **Security:** Handles authentication and authorization.

---

## ⚙️ Installation & Setup

Follow these steps to run ApiPilot locally.

### Prerequisites

Install the following:

- Java 21
- Maven
- Node.js and npm
- MySQL 8
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/AyushMahantare/api-management-platform.git
```

Navigate into the project:

```bash
cd api-management-platform
```

### 2. Configure MySQL

Create a database:

```sql
CREATE DATABASE api_management;
```

Make sure your MySQL server is running.

### 3. Configure Backend Environment Variables

The backend uses environment variables for database credentials and JWT configuration.

Configure these variables in your operating system or IDE:

```text
DB_URL=jdbc:mysql://localhost:3306/api_management
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
```

Do not commit real passwords or JWT secrets to GitHub.

The example configuration is available at:

`backend/resources/application.example.properties`

### 4. Run the Backend

Open a terminal:

```bash
cd backend
```

Build the application:

```bash
mvn clean package -DskipTests
```

Start Spring Boot:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a local environment file named `.env.local` inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔗 Main API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register a user |
| POST | `/api/users/login` | Authenticate a user |
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update user profile |
| POST | `/api/apis/register` | Register an API |
| GET | `/api/apis/my-apis` | Get user's APIs |
| GET | `/api/apis/{apiId}` | Get API details |
| PUT | `/api/apis/{apiId}` | Update an API |
| DELETE | `/api/apis/{apiId}` | Deactivate an API |
| POST | `/api/apis/{apiId}/keys` | Generate an API key |
| GET | `/api/apis/{apiId}/keys` | Get API keys |
| POST | `/api/apis/{apiId}/keys/validate` | Validate an API key |
| GET | `/api/analytics/overview` | Get analytics overview |
| GET | `/api/analytics/logs` | Get API usage logs |
| GET | `/api/analytics/daily` | Get daily analytics |
| GET | `/api/rate-limits` | Get rate limit settings |
| PUT | `/api/rate-limits/{apiId}` | Update rate limits |

Protected endpoints require JWT authentication unless they use the API key authentication flow.

---

## 🎨 Application Screenshots

ApiPilot features a modern dark-themed dashboard with a purple accent color and a clean, responsive interface.

### 1. Dashboard

Overview of API activity, usage statistics, and platform performance.

![ApiPilot Dashboard](Screenshots/Dashboard.png)

### 2. API Management

Register, view, update, and manage your APIs.

![API Management](Screenshots/Endpoits.png)

### 3. API Key Management

Generate, activate, deactivate, and revoke API keys.

![API Key Management](Screenshots/apiKeys.png)

### 4. Usage Analytics

Visualize API usage and monitor request activity.

![Usage Analytics](Screenshots/Usage.png)

### 5. Rate Limit Management

Configure request limits for individual APIs.

![Rate Limit Management](Screenshots/RateLImit.png)

### 6. User Profile

View and update your account information.

![User Profile](Screenshots/Profile.png)

---

## 🔒 Security Considerations

Security is an important part of ApiPilot.

- Passwords are hashed using BCrypt.
- JWT tokens are used for user authentication.
- API keys are stored as hashes.
- API key expiration and status are validated.
- Protected endpoints require authentication.
- Database credentials and JWT secrets are configured through environment variables.

**Important:** Never upload `.env` files, database passwords, or JWT secrets to a public repository.

---

## 🚧 Future Improvements

Some planned improvements include:

- Persistent rate-limit tracking.
- Real-time analytics using WebSockets.
- Advanced usage reports and visualizations.
- Email notifications and alerts.
- Production deployment.
- Persistent subscription and payment integration.

---

## 👨‍💻 Developer

**Ayush Mahantare**

B.Tech – Computer Science & Engineering

- GitHub: [AyushMahantare](https://github.com/AyushMahantare)
- Project Repository: [ApiPilot – API Management Platform](https://github.com/AyushMahantare/api-management-platform)

---

## 📄 License

This project is available for learning and educational purposes.