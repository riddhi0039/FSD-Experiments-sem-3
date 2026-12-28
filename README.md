# FSD Workshop-I Experiments — ECE

**ABES Engineering College, Ghaziabad | Course Code: 25VA351 | Session: 2026–27**

- Student Name: **Riddhi Bose**
- Roll Number: **2500320310098**
- Branch / Section: **ECE / A**
- Semester: **III**

This repository contains implementations and run instructions for all 12 experiments listed in the FSD Workshop-I lab manual. Experiments 11 and 12 are value-added experiments.

## Experiment Index

| No. | Experiment | Folder |
|---|---|---|
| 1 | Node.js Event-Driven Programming and Event Loop | `Experiment-01-Event-Loop` |
| 2 | File Handling Using the Node.js fs Module | `Experiment-02-File-Handling` |
| 3 | Creating a Basic HTTP Server Using Node.js | `Experiment-03-HTTP-Server` |
| 4 | Building a Basic GraphQL API | `Experiment-04-GraphQL-API` |
| 5 | Implementing GET, POST, PUT and DELETE Routes in Node.js | `Experiment-05-CRUD-Routes` |
| 6 | Express Server Serving Separate HTML Pages | `Experiment-06-Express-HTML-Pages` |
| 7 | MongoDB Database and Collection Setup | `Experiment-07-MongoDB-Setup` |
| 8 | MongoDB CRUD Operations Using mongosh | `Experiment-08-Mongosh-CRUD` |
| 9 | Developing a REST API Using Express and MongoDB | `Experiment-09-REST-API` |
| 10 | Version Control and GitHub Submission | `Experiment-10-Git-GitHub` |
| 11 | Dockerizing a Node.js and MongoDB Application (Value Added) | `Experiment-11-Docker` |
| 12 | Student Management System Using MERN, Docker and Render (Value Added) | `Experiment-12-MERN-Student-System` |

## Requirements

- Node.js LTS and npm
- VS Code
- MongoDB Community Server + `mongosh`, or MongoDB Atlas
- Postman (or an equivalent API client)
- Git and a GitHub account
- Docker Desktop for Experiments 11–12

## Important setup notes

1. Open this repository's root folder in VS Code.
2. Read the `README.md` inside an experiment before running it.
3. Run `npm install` inside the relevant Node.js project folder.
4. Copy `.env.example` to `.env` and fill in your own local/Atlas connection values where needed.
5. Never commit `.env`, credentials, `node_modules`, or API keys.
6. Each experiment contains its own `screenshots/` folder. Save genuine screenshots there after running and verifying the experiment. The root `output/` folder is also provided to match the submission instruction sheet.
7. Replace the student placeholders above before submitting.

## Screenshot checklist

- [-] Experiment 01 — terminal output showing events and event-loop callbacks
- [-] Experiment 02 — terminal output showing file create/read/append/delete
- [-] Experiment 03 — terminal and browser/Postman response
- [-] Experiment 04 — GraphiQL query and JSON response
- [-] Experiment 05 — GET, POST, PUT and DELETE API tests
- [-] Experiment 06 — Home, About and Contact pages
- [-] Experiment 07 — `studentDB` and `students` collection in mongosh/Compass
- [-] Experiment 08 — insert, find, update and delete output
- [-] Experiment 09 — REST API tests for all four methods
- [-] Experiment 10 — Git commit/push and GitHub repository
- [-] Experiment 11 — Docker build, running container and API response
- [-] Experiment 12 — React app, API and (if deployed) Render URL

## Git submission

The instruction sheet asks for a separate commit and push after each experiment. Example:

```bash
git add Experiment-01-Event-Loop
git commit -m "Experiment 01: Node.js event loop"
git push
```

Repeat in experiment order. Do not claim a screenshot, test, commit, or deployment until you have actually completed it.
