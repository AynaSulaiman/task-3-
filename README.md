# Task 3 - Login System (Express + MongoDB + Session + Class)

## Features
- Register user: `POST /register`
- Login user: `POST /login`
- Protected dashboard: `GET /dashboard`
- Logout user: `GET /logout`

## Project Files
- `server.js`
- `config/db.js` (MongoDB connection)
- `classes/User.js` (User class with `register()` and `login()`)
- `models/UserModel.js` (Mongoose model using `users` collection)
- `middleware/auth.js` (dashboard protection)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example`.
3. Make sure MongoDB is running locally.
4. Start server:
   ```bash
   npm run dev
   ```
   or
   ```bash
   npm start
   ```

## Environment Variables
```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
SESSION_SECRET=your-super-secret-key
```

## API Testing Examples (Postman)
### Register
- Method: `POST`
- URL: `http://localhost:3000/register`
- Body (JSON):
```json
{
  "username": "john",
  "password": "12345"
}
```
- Response: `User registered successfully`

### Login
- Method: `POST`
- URL: `http://localhost:3000/login`
- Body (JSON):
```json
{
  "username": "john",
  "password": "12345"
}
```
- Response: `Login successful`

### Dashboard (Protected)
- Method: `GET`
- URL: `http://localhost:3000/dashboard`
- Response: `Welcome john`

### Logout
- Method: `GET`
- URL: `http://localhost:3000/logout`
- Response: `Logout successful`

## Suggested Git Commit Structure
```bash
git init
git add .
git commit -m "Initial project setup with Express server"
git commit -m "Added MongoDB connection using Mongoose"
git commit -m "Created User class with register method"
git commit -m "Implemented login route with session"
git commit -m "Added dashboard protected route"
git commit -m "Implemented logout functionality"
```
# task-3-
