# Cinema Booking System (MERN Stack)

A modern, full-stack Cinema Booking System built with MongoDB, Express, React, and Node.js. Featuring a premium UI inspired by Netflix and BookMyShow.

## Features
- **Authentication**: JWT-based login/register.
- **Movie Browsing**: Search and filter movies by genre.
- **Theatre Selection**: View theatres and show timings.
- **Seat Booking**: Interactive grid-based seat selection.
- **Admin Dashboard**: Manage movies, theatres, and shows with analytics charts.
- **User Dashboard**: View booking history.
- **Double Booking Prevention**: Logic to prevent multiple users from booking the same seat.

## Project Structure
- `client/`: React frontend (Vite)
- `server/`: Node.js/Express backend

## Installation

### Prerequisites
- Node.js installed
- MongoDB installed and running (default: `mongodb://localhost:27017/cinema_booking`)

### 1. Setup Backend
```bash
cd server
npm install
# Create a .env file (one is already provided with defaults)
node seed.js # To populate initial movies and theatres
npm start
```

### 2. Setup Frontend
```bash
cd client
npm install
npm run dev
```

## Default Admin Credentials
You can register as an admin from the registration page by selecting "Register as Admin" from the dropdown.

## Technologies Used
- **Frontend**: React, React Router, Axios, Lucide React, Chart.js, Vanilla CSS.
- **Backend**: Node.js, Express, Mongoose, JWT, BcryptJS.
- **Database**: MongoDB.
