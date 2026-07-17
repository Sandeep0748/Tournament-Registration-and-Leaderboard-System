# Tournament Registration & Leaderboard System

A production-ready REST API for managing tournament registrations and leaderboards using Node.js, Express.js, MongoDB, and Mongoose.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## Live API

https://tournament-registration-and-leaderboard.onrender.com

## Features

- Create and manage players
- Create and manage tournaments
- Register players for tournaments
- Submit and update player scores
- View tournament leaderboards with pagination
- Get individual player rankings
- Search players by name
- Sort leaderboards (ascending/descending)
- Comprehensive validation and error handling
- Clean architecture with MVC pattern

## Installation

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/tournament_db
PORT=5000
```

## Project Structure

```
tournament-backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── validators/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Available Endpoints

- **POST** `/api/players` - Create a new player
- **POST** `/api/tournaments` - Create a new tournament
- **POST** `/api/tournaments/:id/register` - Register player for tournament
- **POST** `/api/tournaments/:id/score` - Submit/update player score
- **GET** `/api/tournaments/:id/leaderboard` - Get tournament leaderboard
- **GET** `/api/tournaments/:id/player/:playerId` - Get player rank

### Root Endpoint

**GET** `/`

Response:
```json
{
  "success": true,
  "message": "Tournament Registration & Leaderboard API is running"
}
```

## API Examples

### Create Player
```bash
curl -X POST http://localhost:5000/api/players \
  -H "Content-Type: application/json" \
  -d '{"name":"Sandeep","email":"abc@gmail.com","country":"India"}'
```

### Create Tournament
```bash
curl -X POST http://localhost:5000/api/tournaments \
  -H "Content-Type: application/json" \
  -d '{"name":"PUBG Championship","maxPlayers":50}'
```

### Register Player
```bash
curl -X POST http://localhost:5000/api/tournaments/{tournamentId}/register \
  -H "Content-Type: application/json" \
  -d '{"playerId":"{playerId}"}'
```

### Submit Score
```bash
curl -X POST http://localhost:5000/api/tournaments/{tournamentId}/score \
  -H "Content-Type: application/json" \
  -d '{"playerId":"{playerId}","score":120}'
```

### Get Leaderboard
```bash
curl http://localhost:5000/api/tournaments/{tournamentId}/leaderboard
```

### Get Player Rank
```bash
curl http://localhost:5000/api/tournaments/{tournamentId}/player/{playerId}
```

## Postman Collection

Import `Tournament.postman_collection.json` to test all API endpoints easily.
