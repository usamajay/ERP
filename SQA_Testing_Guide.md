
# ERP System - SQA Testing Guide

Welcome to the **SQA Testing Guide** for the ERP System. This document will walk you through the process of setting up the system and testing the various features and endpoints. 

## Project Overview
The **ERP System** is a full-stack application designed for a food business. It includes a **backend** built with **Node.js** and **PostgreSQL** and a **frontend** built using **Next.js** (React). The system offers the following features:

- **Inventory Management**
- **Sales and Purchase Modules**
- **Customer and Supplier Management**
- **Financial Reports**
- **User Authentication (JWT)**

Your goal is to test the **backend API** and **frontend functionality**, and to ensure the system works as expected.

## 1. Prerequisites

Before you begin testing, please ensure you have the following installed:

- **Node.js** (v16 or higher) - [Install Node.js](https://nodejs.org/en/download/)
- **PostgreSQL** (v12 or higher) - [Install PostgreSQL](https://www.postgresql.org/download/)
- **Postman** (for API testing) - [Install Postman](https://www.postman.com/downloads/)

## 2. Setting Up the System

### 2.1 **Clone the Repository**

Clone the repository using the following command:

```bash
git clone https://github.com/yourusername/erp-system.git
cd erp-system
```

### 2.2 **Install Dependencies**

#### Backend:
Navigate to the **backend** folder:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

#### Frontend:
Navigate to the **frontend** folder:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

### 2.3 **Environment Configuration**

Please configure the `.env` files for both the **frontend** and **backend** as follows:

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

### 2.4 **Running the System Locally**

#### Backend:
Start the backend server in the **backend** folder:

```bash
npm run dev
```

The backend will be available at `http://localhost:4000`.

#### Frontend:
Start the frontend server in the **frontend** folder:

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`.

### 2.5 **Database Setup**

Ensure **PostgreSQL** is installed and running. Create the `erp` database using the following command:

```bash
createdb erp
```

Run the provided SQL scripts to set up the database schema.

---

## 3. Testing the System

### 3.1 **Login (JWT Authentication)**

Test the login functionality by sending a **POST** request to `http://localhost:4000/v1/auth/login` with the following JSON data in **Postman**:

```json
{
  "username": "admin",
  "password": "password123"
}
```

If successful, the response will contain the **JWT access token** and **refresh token**.

### 3.2 **Create a Party (POST /v1/parties)**

To create a new party, send a **POST** request to `http://localhost:4000/v1/parties` with the following JSON data:

```json
{
  "name": "John Doe",
  "type": "customer",
  "contact": "123-456-7890",
  "address": "123 Street, City"
}
```

### 3.3 **List Parties (GET /v1/parties)**

To fetch a list of parties, send a **GET** request to `http://localhost:4000/v1/parties`.

### 3.4 **Health Check**

To check the status of the API and the database, use the following endpoints:

- **API Health**: `http://localhost:4000/v1/meta/health`
- **DB Health**: `http://localhost:4000/v1/meta/db`

## 4. Issue Reporting

If you encounter any issues during testing, please report them via GitHub Issues. Include the following details:

- **Steps to Reproduce**
- **Expected Behavior**
- **Actual Behavior**
- **Error Messages**

Please also attach **screenshots** and **logs** where applicable.

---

## 5. Collaboration Guidelines

- Use **Postman** for API testing and **browser** for frontend testing.
- Document any bugs or issues in the **GitHub Issues** section.
- Communicate with the team for any clarification on features.

Good luck and happy testing! Feel free to reach out if you need assistance. 😊
