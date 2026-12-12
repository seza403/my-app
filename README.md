# Clinic Patient Portal

A full-stack web app for a medical clinic. Visitors can check their eligibility for a consultation, create an account, sign in, and view a protected dashboard with their medical profile.

## Features

- **Eligibility check** that guides new patients through a short questionnaire before sign-up
- **Account creation and login** with hashed passwords (bcrypt) and JWT-based sessions
- **Protected dashboard** behind a private route, only reachable with a valid token
- **Responsive UI** with a sticky navbar, hero section and footer, styled with SCSS

## Tech stack

| Layer | Tools |
|---|---|
| Front end | React 19, React Router, Axios, SCSS |
| Back end | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, bcrypt.js |

## Project structure

```
├── src/                # React front end
│   ├── pages/          # Home, Eligibility, Auth, Dashboard
│   ├── scss/           # Styles
│   └── PrivateRoute.js # Guards authenticated routes
└── backend/            # Express API
    ├── routes/         # /api/auth
    ├── controllers/
    ├── middleware/
    ├── models/         # Mongoose User model
    └── server.js
```

## Getting started

**Prerequisites:** Node.js 18+ and a MongoDB database (local or Atlas).

1. Clone the repo and install the front-end dependencies:

   ```bash
   git clone https://github.com/seza403/clinic-patient-portal.git
   cd clinic-patient-portal
   npm install
   ```

2. Install the back-end dependencies and create `backend/.env`:

   ```bash
   cd backend
   npm install
   ```

   ```
   MONGO_URI=your-mongodb-connection-string
   JWT_SECRET=your-secret
   PORT=5000
   ```

3. Start the API (from `backend/`) and the front end (from the project root):

   ```bash
   npm start
   ```

The front end runs on http://localhost:3000 and the API on http://localhost:5000.

## Author

Mikail Bugday · [LinkedIn](https://www.linkedin.com/in/mikail-bugday-690657280/)
