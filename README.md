# FleetLink — Full Stack (TypeScript backend) Project

This archive contains a starter full-stack FleetLink project:
- backend: TypeScript (Express + Mongoose) in `backend/`
- frontend: React (Vite) in `frontend/`
- docker-compose.yml to run MongoDB, backend, and frontend together.

## Quick run with Docker (recommended)
1. Make sure Docker and docker-compose are installed.
2. From the project root run:
   ```
   docker-compose up --build
   ```
3. Frontend: http://localhost:5173
   Backend API base: http://localhost:4000/api

## Backend notes
- Dev: `cd backend && npm install && npm run dev`
- Build: `npm run build` then `npm start`
- Tests: `npm install` then `npm test` (you need a MongoDB for tests or configure MONGODB_URI)

## Placeholder duration logic
Ride duration uses `Math.abs(parseInt(toPincode)-parseInt(fromPincode)) % 24` as a simple placeholder.

