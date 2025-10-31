# Advanced Fitness Tracker API

A simple Node/Express backend for logging workouts. Supports API-key based authentication, create/read/update/delete workouts persisted to `data/workouts.json`.

## Quick start

1. Copy files into a project directory.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `API_KEYS` and optionally `PORT`.
4. Run `npm start` (or `npm run dev` during development).

## Authentication

This project uses a simple API-key based system. Put your key in the `x-api-key` header or `Authorization: Bearer <key>`.

Format for `.env` `API_KEYS` (comma-separated):

```
user1:abcd1234:user,admin:adminkey:admin
```

When the server sees `x-api-key: abcd1234` the request will be treated as user `user1`.

## Endpoints

### POST /api/workouts
Create a workout.

Body (JSON):
```
{ "date": "2025-10-31", "exercise": "running", "duration": 30, "caloriesBurned": 300, "notes": "felt good" }
```

Headers:
```
x-api-key: <your-key>
```

Responses:
- `201` with created workout
- `400` missing/invalid fields
