# Experiment 9: Developing a REST API Using Express and MongoDB

## Aim
Build a Mongoose-backed student API with POST, GET, PUT and DELETE endpoints.

## Setup
```bash
npm install
```
Copy `.env.example` to `.env`, then set `MONGODB_URI` to your local MongoDB URI or Atlas connection string. Keep `.env` private.

## Run
```bash
npm start
```
Server default: `http://localhost:3003`

## Postman tests
- `POST /students` — JSON body: `{"rollNo":"ECE201","name":"Anurag","age":20,"branch":"ECE"}` (use your own test record).
- `GET /students` — list records.
- `PUT /students/<mongo-id>` — JSON body with fields to update, e.g. `{"age":21}`.
- `DELETE /students/<mongo-id>` — delete the selected record.

Use the `_id` returned by POST/GET for PUT and DELETE. Expected statuses: POST 201, GET 200, successful PUT/DELETE 200, invalid ID 400, missing record 404. Capture each Postman response.
