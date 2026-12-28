# Experiment 7: MongoDB Database and Collection Setup

**Aim:** Install/access MongoDB locally or use MongoDB Atlas, then create `studentDB` and `students`.

## Option A — Local MongoDB
1. Install MongoDB Community Server and MongoDB Shell (`mongosh`) if not already installed.
2. Start the MongoDB service.
3. Open a terminal and run `mongosh`.
4. Copy commands from `setup.js` into the shell.

## Option B — MongoDB Atlas
1. Create an Atlas project and a free cluster if available.
2. Create a database user with a strong password.
3. Add your current lab IP address to Network Access (avoid unrestricted access for normal use).
4. Connect using Atlas Shell/Compass and run the commands from `setup.js`.

## Verification
Run `use studentDB`, `show collections`, and `db.students.find()`. MongoDB creates a database on disk when data is first stored. Capture your own mongosh/Compass evidence in `screenshots/`.
