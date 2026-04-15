# FastAPI Scalable Backend API

A production-ready, modular REST API built with FastAPI, SQLAlchemy, and PostgreSQL.

## Features

- **Authentication**: JWT-based authentication with password hashing (Bcrypt).
- **Role-Based Access Control (RBAC)**: Supports `User` and `Admin` roles.
- **Task Management**: Full CRUD operations for tasks with ownership checks.
- **Advanced Querying**: Pagination, filtering (by completion status), and sorting for tasks.
- **Validation**: Strict input/output validation using Pydantic schemas.
- **Database**: MongoDB (Atlas) with Beanie ODM.
- **Modular Structure**: Organized for scalability and maintainability.
- **Auto-Documentation**: Built-in Swagger UI and ReDoc.

## Project Structure

```text
app/
├── api/          # API Route handlers
│   └── v1/       # Version 1 endpoints
├── core/         # Core config (Security, Settings)
├── db/           # Database session and base
├── models/       # SQLAlchemy models
└── schemas/      # Pydantic validation schemas
main.py           # Entry point
```

## Setup Instructions

### 1. Prerequisites
- Python 3.10+
- MongoDB Atlas account (or local MongoDB instance)

### 2. Installation
1. Clone the repository.
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### 3. Configuration
1. Copy `.env.example` to `.env`.
2. Update the environment variables in `.env` with your MongoDB URI (`MONGODB_URI`) and database name (`MONGODB_DB`).

### 4. Running the Application
```bash
uvicorn main:app --reload
```
The API will be available at `http://localhost:8000`.

### 5. API Documentation
- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

## API Versioning
All API endpoints are prefixed with `/api/v1/`.

## Author
Developed as part of the backend assignment.
