# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

## Aim
Create a Dockerfile, build a Node.js API image and run it with MongoDB locally.

## Prerequisites
Docker Desktop must be installed and running.

## Run with Docker Compose (recommended)
```bash
docker compose up --build -d
docker compose ps
docker compose logs app
```
Open `http://localhost:3004/` and `http://localhost:3004/health`.

## Stop
```bash
docker compose down
```
To remove the MongoDB data volume too (destructive):
```bash
docker compose down -v
```

## Manual image build (optional)
```bash
docker build -t fsd-node-mongo .
```
The compose setup is recommended because it creates a Docker network and makes MongoDB reachable by the hostname `mongo`. Do not use `localhost` as the MongoDB hostname from inside the app container.
