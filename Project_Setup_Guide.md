
# ERP System - Project Setup Guide

## Project Overview
The ERP System is a **full-stack web application** designed for managing business operations in the food industry. It includes a **backend** API built with **Node.js and Express**, a **frontend** using **Next.js**, and a **PostgreSQL** database. The project includes features like:

- Inventory management
- Sales and purchase modules
- Customer and supplier management
- Financial reporting
- JWT-based user authentication and authorization

## Prerequisites
Before setting up the project, ensure that you have the following installed:

- **Node.js** (v16 or higher) - [Install Node.js](https://nodejs.org/en/download/)
- **PostgreSQL** (v12 or higher) - [Install PostgreSQL](https://www.postgresql.org/download/)
- **Git** (for version control) - [Install Git](https://git-scm.com/)

## Setting Up the Project

### 1. Clone the Repository

Clone the project repository from GitHub:

```bash
git clone https://github.com/yourusername/erp-system.git
cd erp-system
```

### 2. Install Dependencies

#### Backend Setup:
1. Navigate to the **backend** folder:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```

#### Frontend Setup:
1. Navigate to the **frontend** folder:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```

### 3. Environment Configuration

Create `.env` files in both the **frontend** and **backend** directories.

#### Backend:
In the **backend** directory, create a `.env` file with the following content:

```plaintext
NODE_ENV=development
PORT=4000
DATABASE_URL=postgres://postgres:postgres@localhost:5433/erp
JWT_SECRET=yourJWTSecretHere
```

#### Frontend:
In the **frontend** directory, create a `.env.local` file with the following content:

```plaintext
NEXT_PUBLIC_API_URL=http://localhost:4000/v1
```

### 4. Database Setup

1. Ensure that **PostgreSQL** is installed and running. 
2. Create the `erp` database:
   ```bash
   createdb erp
   ```
3. Run the provided SQL scripts to create the necessary database tables.

### 5. Running the Project Locally

#### Backend:
Start the backend server:
```bash
npm run dev
```
The backend will be running at `http://localhost:4000`.

#### Frontend:
Start the frontend server:
```bash
npm run dev
```
The frontend will be running at `http://localhost:3000`.

### 6. API Endpoints

- **POST /v1/auth/login**: Login using username/email and password to receive a JWT token.
- **POST /v1/parties**: Create a new party.
- **GET /v1/parties**: Fetch the list of all parties.

## Testing

Use **Postman** to test the endpoints. Test authentication, CRUD operations, and the health check endpoints.

## License

This project is licensed under the [MIT License](LICENSE).
