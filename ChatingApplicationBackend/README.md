# Chat Application Backend

A real-time chat application backend built with Node.js, Express, Socket.IO, MongoDB, and JWT authentication.

## Features

- User Authentication (Signup/Login)
- JWT-based Authorization
- Real-time Messaging with Socket.IO
- Email Notifications / OTP Verification
- File Upload Support
- Cloud Storage Integration
- Secure Password Hashing
- RESTful APIs

## Tech Stack

- Node.js
- Express.js
- MongoDB / Mongoose
- Socket.IO
- JWT Authentication
- Nodemailer
- Multer
- Cloudinary // based on your use case 
- winston  // logs errors/info into files and console
- helmet // secures Express apps by setting various HTTP headers
- cors // provides a Connect/Express middleware that can be used to enable CORS with various options.
- express-rate-limit // Basic rate-limiting middleware for Express
- morgan // logs every HTTP request
- bcrypt // for hashing passwords
- dotenv // loads environment variables from a .env file
- http-status // HTTP Status codes and messages for Node.js
- validator // A library of string validators and sanitizers.
- passport // Simple, unobtrusive authentication for Node.js.
- passport-jwt // Passport strategy for authenticating with a JSON Web Token.
- jsonwebtoken // An implementation of JSON Web Tokens.
- moment // Parse, validate, manipulate, and display dates and times in JavaScript.
- mongoose-paginate-v2 // Mongoose plugin for pagination.
- express-mongo-sanitize // Sanitize user-supplied data to prevent MongoDB Operator Injection.
- xss-clean // Sanitize user input coming from POST body, GET queries, and url params to prevent XSS attacks.


## Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd <project-folder>