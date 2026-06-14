# Authentication System

## Overview

This project is a secure Authentication System built using Node.js, Express.js, MongoDB, EJS, bcrypt, and express-session.

The system allows users to:

* Register with username, email, and password
* Login securely
* Access protected routes
* Maintain user sessions
* Logout safely

## Features

### User Registration

* Username validation
* Email validation
* Password hashing using bcrypt

### User Login

* Credential verification
* Session creation after successful login

### Protected Routes

* Dashboard accessible only after login

### Logout

* Session destruction and user logout

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* EJS
* bcryptjs
* express-session

## Installation

1. Clone repository

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
npm install
```

3. Configure .env file

```env
MONGO_URI=your_mongodb_connection
SESSION_SECRET=your_secret_key
```

4. Start server

```bash
npm start
```

5. Open browser

```text
http://localhost:3000
```

## Security Measures

* Passwords hashed using bcrypt
* Session-based authentication
* Protected routes
* Input validation
* Duplicate email prevention

## Author

Preeti
