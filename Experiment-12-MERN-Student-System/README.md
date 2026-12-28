# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

## Aim
Build a React frontend and Express/MongoDB backend that can add, list and delete students; containerize and prepare deployment.

## Local setup (without Docker)
1. Start MongoDB locally or create an Atlas database.
2. In `backend/`, run `npm install`, copy `.env.example` to `.env`, and set `MONGODB_URI`.
3. In `frontend/`, run `npm install`; copy `.env.example` to `.env` if you need to change the API URL.
4. Terminal 1: `cd backend` then `npm start`.
5. Terminal 2: `cd frontend` then `npm run dev`.
6. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Run with Docker Compose
From this experiment folder:
```bash
docker compose up --build
```
Open `http://localhost:8080`; backend API is on `http://localhost:5000/api/students`. Stop with `Ctrl+C`, then `docker compose down`.

## Features
- Add student with roll number, name, age and branch.
- View all student records.
- Delete a student.
- Backend also exposes PUT update route as an extension.

## Render deployment outline
1. Push this project to GitHub.
2. Create a MongoDB Atlas database and copy its connection URI into Render backend environment variable `MONGODB_URI`.
3. Deploy the backend as a Web Service using `backend/` as the root directory (or deploy using its Dockerfile). Set `PORT` if required and `CLIENT_ORIGIN` to the deployed frontend URL.
4. Deploy the frontend as a Static Site using `frontend/` as the root directory. Build command: `npm install && npm run build`; publish directory: `dist`.
5. Set frontend environment variable `VITE_API_BASE_URL` to the deployed backend base URL, then redeploy/rebuild.
6. Test add, view and delete from the deployed frontend and verify records persist in Atlas.

**Important:** The included Compose file is a local demonstration. For Render, configure separate services and real environment variables; do not expose credentials in GitHub. Render free-tier/service availability may change.
