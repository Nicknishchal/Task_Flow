<<<<<<< HEAD
# 🚀 Full-Stack Task Management System
=======
# Full-Stack Task Management System
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3

A production-ready Task Management application featuring a secure FastAPI backend and a modern Vanilla JavaScript frontend. Developed as part of a **Backend Developer Internship Assignment**, this project demonstrates clean architecture, scalable API design, and robust security practices.

---

<<<<<<< HEAD
## 🎯 Project Overview
=======
## Project Overview
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3

This project is designed to handle user-specific task lifecycles with a focus on security and data integrity. It provides a seamless experience for users to manage their daily tasks while offering an administrative layer for system-wide visibility.

**Core Highlights:**
- **Secure Authentication:** JWT-based login/registration with encrypted passwords.
- **RBAC (Role-Based Access Control):** Granular permissions for Users and Admins.
- **API First:** Fully documented REST API following industry standards.
- **Responsive UI:** Clean, modern dashboard built with high-fidelity CSS.

---

## 🛠 Tech Stack

### **Backend**
- **Framework:** FastAPI (High performance Python framework)
- **Database:** MongoDB
- **ODM:** Beanie (Asynchronous Python ODM for MongoDB)
- **Security:** JWT (JSON Web Tokens) & Passlib (Bcrypt hashing)
- **Validation:** Pydantic (Data validation and settings management)

### **Frontend**
- **Language:** Vanilla JavaScript (ES6+)
- **Styling:** Custom Vanilla CSS (Modern UI/UX)
- **Integration:** Fetch API for asynchronous backend communication

---

## Key Features

### Authentication & Security
- **Secure Onboarding:** User registration with password hashing using `bcrypt`.
- **Stateless Auth:** JWT-based authentication for secure session management.
- **Protected Routes:** API endpoints guarded by authentication middleware.
- **Error Handling:** Real-time feedback for invalid credentials or unauthorized access.

### RBAC (Role-Based Access Control)
- **User Role:** Create, view, update, and delete personal tasks.
- **Admin Role:** Full administrative visibility—ability to view all tasks across the platform while maintaining integrity.

### Task Management
- **Full CRUD:** Create, Read, Update, and Delete tasks effortlessly.
- **Ownership Validation:** Strict checks to ensure users only interact with their own data.
- **Data Integrity:** Schema-level validation for task attributes (title, description, status).

### Frontend Experience
- **Interactive Dashboard:** Dynamic task listing and management without page reloads.
- **State Management:** Localized handling of JWT and user sessions.
- **Responsive Layout:** Optimized for various screen sizes with a premium dark-themed aesthetic.

---

## Project Structure

```text
root/
├── backend/                # FastAPI Application
│   ├── config/             # Database & Security configurations
│   ├── models/             # Beanie database models
│   ├── schemas/            # Pydantic validation schemas
│   ├── routes/             # API Endpoints (Auth, Tasks, Users)
│   ├── middleware/         # Auth & CORS middleware
│   ├── controllers/        # Business logic (optional layer)
│   ├── main.py             # Application entry point
│   └── requirements.txt    # Backend dependencies
│
├── frontend/               # Vanilla JS Application
│   ├── index.html          # Authentication (Login/Register)
│   ├── dashboard.html      # Task Management interface
│   ├── style.css           # Modern UI styling
│   └── script.js           # Frontend logic & API integration
│
└── README.md               # Project documentation
```

---

<<<<<<< HEAD
## ⚙️ Setup Instructions
=======
## Setup Instructions
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3

### 1. Clone the Repository
```bash
git clone <repo-link>
cd <project-folder>
```

### 2. Backend Configuration
1. **Navigate to backend:**
   ```bash
   cd "Backend"
   ```
2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
4. **Environment Variables:**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```
5. **Run the server:**
   ```bash
   uvicorn main:app --reload
   ```

### 3. Frontend Configuration
1. **Navigate to frontend:**
   ```bash
   cd ../Frontend
   ```
2. **Launch Application:**
   - Simply open `index.html` in your browser.
   - Or use a local server (e.g., Live Server extension in VS Code) for a better experience.

---

## 🔗 API Reference

### **Authentication**
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/v1/auth/register` | `POST` | Register a new user |
| `/api/v1/auth/login` | `POST` | Login and receive JWT |

### **Tasks**
| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/v1/tasks` | `GET` | List all tasks (filtered by user/admin) |
| `/api/v1/tasks` | `POST` | Create a new task |
| `/api/v1/tasks/{id}` | `PUT` | Update an existing task |
| `/api/v1/tasks/{id}` | `DELETE` | Delete a task |

### **API Documentation**
Once the backend is running, access the interactive docs:
- **Swagger UI:** [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc:** [http://localhost:8000/redoc](http://localhost:8000/redoc)

---

<<<<<<< HEAD
## 🔒 Security Practices
=======
## Security Practices
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3
- **Password Hashing:** Utilizing `passlib` with `bcrypt` to ensure user passwords are never stored in plain text.
- **JWT Authorization:** Stateless session management with tokens passed via `Authorization` headers.
- **Input Sanitization:** Using Pydantic to strictly validate incoming request bodies.
- **Dependency Injection:** Leveraging FastAPI's `Depends` for reusable and testable authentication logic.

---

<<<<<<< HEAD
## 📈 Scalability & Future-Proofing
=======
## Scalability & Future-Proofing
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3
- **Modular Design:** Backend routes and logic are separated into modules, allowing for easy feature expansion.
- **Stateless Architecture:** JWT allows the backend to scale horizontally across multiple instances without shared session state.
- **NoSQL Flexibility:** MongoDB/Beanie allows for schema evolution without complex migrations.
- **Microservices Ready:** The authentication and task logic can be easily decoupled into independent microservices.

---

<<<<<<< HEAD
## 👨‍💻 Author
=======
## Author
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3
**Developed as part of the Backend Developer Internship Assignment.**

This project serves as a showcase of core backend engineering principles including secure data handling, clean API design, and full-stack integration.

---

<<<<<<< HEAD
### ⭐ Final Note
=======
### Final Note
>>>>>>> f372bb1ba3e02c8fb7b85747b408b9aa713190b3
Thank you for reviewing my project! I am committed to writing clean, maintainable, and efficient code. If you have any questions or feedback, feel free to reach out.
