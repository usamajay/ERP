# ALMEHBOOB ERP Monorepo (Scaffold)
Tech: Next.js (React, TS), NestJS (TS), PostgreSQL
This scaffold mirrors your 12 epics and includes basic controllers/services with TODOs.

Install Dependencies:
Navigate to the backend folder: npm install
Navigate to the frontend folder: Navigate to the frontend folder:
Environment Configuration:
Please configure the .env files for both the frontend and backend as follows:
Backend:
In the backend directory, create a .env file with the following content:

NODE_ENV=development
PORT=4000
DATABASE_URL=postgres://postgres:postgres@localhost:5433/erp
JWT_SECRET=yourJWTSecretHere

Frontend:
In the frontend directory, create a .env.local file with the following content:
NEXT_PUBLIC_API_URL=http://localhost:4000/v1

Running the System Locally
Backend:
Start the backend server in the backend folder:
npm run dev
The backend will be available at http://localhost:4000

Frontend:
Start the frontend server in the frontend folder:
npm run dev
The frontend will be available at http://localhost:3000

Database Setup
Ensure PostgreSQL is installed and running. Create the erp database using the following command:
createdb erp
Run the provided SQL scripts to set up the database schema.

Testing the System
Login (JWT Authentication)
Test the login functionality by sending a POST request to http://localhost:4000/v1/auth/login with the following JSON data in Postman:
{
  "username": "admin",
  "password": "password123"
}
If successful, the response will contain the JWT access token and refresh token.

reate a Party (POST /v1/parties)
To create a new party, send a POST request to http://localhost:4000/v1/parties with the following JSON data:
{
  "name": "John Doe",
  "type": "customer",
  "contact": "123-456-7890",
  "address": "123 Street, City"
}

ist Parties (GET /v1/parties)
To fetch a list of parties, send a GET request to http://localhost:4000/v1/parties.

3.4 Health Check
To check the status of the API and the database, use the following endpoints:

API Health: http://localhost:4000/v1/meta/health

DB Health: http://localhost:4000/v1/meta/db

Issue Reporting
If you encounter any issues during testing, please report them via GitHub Issues. Include the following details:

Steps to Reproduce

Expected Behavior

Actual Behavior

Error Messages

Please also attach screenshots and logs where applicable.

Collaboration Guidelines
Use Postman for API testing and browser for frontend testing.

Document any bugs or issues in the GitHub Issues section.

Communicate with the team for any clarification on features.

Good luck and happy testing! Feel free to reach out if you need assistance. 