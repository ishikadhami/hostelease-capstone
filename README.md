# HostelEase

**Capstone project:** Hostel Room Allocation and Complaints  
**Student roll number:** 2501060185  
**Project number:** 13

HostelEase is a hostel management web application. Students can view their assigned room and report maintenance issues. Wardens can view room occupancy, assign rooms, and update complaint status.

## Main features

- Student registration and login
- Password hashing with bcrypt
- JWT access tokens and refresh-token endpoint
- Role-based access for students, wardens, and admins
- Room list, room creation API, and room allotment
- Students can report issues for their assigned room
- Wardens can update complaint status
- Dashboard summary uses MongoDB aggregation
- MongoDB schemas, validation, references, and indexes

## Technologies

- Frontend: React, Vite, React Router, Context API
- Backend: Node.js, Express
- Database: MongoDB and Mongoose
- Authentication: bcrypt and JSON Web Tokens

## Project folders

```text
HostelEase/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        └── context/


## Run locally

### Requirements

Install Node.js and MongoDB Community Server. Make sure the MongoDB Server service is running.

### Backend

Open a terminal in the `backend` folder and run:

    npm install

Create a file named `.env` inside `backend` with these values:

    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/hostelease
    JWT_ACCESS_SECRET=your_private_access_secret
    JWT_REFRESH_SECRET=your_private_refresh_secret

Replace the two secret values with your own long random values. Never upload `.env` to GitHub.

Start the backend:

    npm run dev

The API runs at `http://localhost:5000`.

### Add demo data

Open a second terminal in the `backend` folder and run:

    node seed.js

Demo warden: `warden@hostelease.demo`  
Demo student: `aarav@hostelease.demo`  
Password for both: `Hostel@123`

### Frontend

Open a terminal in the `frontend` folder and run:

    npm install
    npm run dev

Open the local address printed in the terminal, usually `http://localhost:5173`.

## API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a student |
| POST | `/api/auth/login` | Public | Sign in |
| POST | `/api/auth/refresh` | Refresh token | Get a new access token |
| GET | `/api/rooms` | Signed in | List rooms |
| GET | `/api/rooms/students` | Warden/admin | List students for room allotment |
| POST | `/api/rooms` | Warden/admin | Create a room |
| POST | `/api/rooms/:roomId/assign` | Warden/admin | Assign a student to a room |
| GET | `/api/complaints` | Signed in | List complaints |
| POST | `/api/complaints` | Student | Submit a room complaint |
| PATCH | `/api/complaints/:complaintId/status` | Warden/admin | Update complaint status |
| GET | `/api/dashboard` | Warden/admin | View hostel summary |

For protected routes, send the access token in the request header:

    Authorization: Bearer YOUR_ACCESS_TOKEN

## Database design

Collections: `User`, `Room`, and `Complaint`.

A room references its student occupants. A complaint references the student who reported it and the room that needs maintenance. The dashboard groups complaints by status and calculates room occupancy.

## Submission checklist

- [ ] Run and check the application on your computer
- [ ] Test the APIs with the Postman collection
- [ ] Add the database schema or ER diagram
- [ ] Push the project to your GitHub account; make sure `.env` is excluded
- [ ] Deploy the frontend and backend, or record a demo if deployment is not possible
- [ ] Submit the required links/files using the class submission form by 27 November 2026
- [ ] Prepare to explain the code and demonstrate the application in your viva