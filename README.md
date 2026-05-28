# Map Pin

Map Pin is a full-stack app for dropping and viewing pins on an interactive map. It includes a React + Vite frontend and an Express + MongoDB backend.

## Features

- Interactive map with map tiles via MapTiler
- Add pins with title, description, and rating
- View pins with popups and timeago timestamps
- Register and login flow

## Tech Stack

- Frontend: React, Vite, MapTiler SDK, Axios
- Backend: Node.js, Express, MongoDB, Mongoose

## Project Structure

- backend/: Express API, MongoDB models, routes
- frontend/: React app (Vite)

## Prerequisites

- Node.js 18+ (or 20+)
- MongoDB connection string
- MapTiler API key

## Environment Variables

Create a .env file in backend/ with:

MONGO_URL=your_mongodb_connection_string

Create a .env file in frontend/ with:

VITE_MAPTILER_API_KEY=your_maptiler_key

## Install Dependencies

Backend:

cd backend
npm install

Frontend:

cd frontend
npm install

## Run Locally

Start backend (port 8000):

cd backend
npm run start

Start frontend (port 5173):

cd frontend
npm run dev

The frontend is configured to proxy /api requests to the backend via Vite.

## Notes

- API routes are mounted under /api (e.g., /api/users, /api/pins).
- For development, run both servers in separate terminals.
