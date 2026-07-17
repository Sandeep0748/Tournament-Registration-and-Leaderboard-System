# Tournament Registration & Leaderboard System

A production-ready REST API for managing tournament registrations and leaderboards using Node.js, Express.js, MongoDB, and Mongoose.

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

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variable management
- **express-validator** - Request validation
- **cors** - Cross-Origin Resource Sharing
- **nodemon** - Development tool (auto-restart)

## Project Structure

```
tournament-backend/
│
├── src/
│ ├── config/
│ │ └── db.js                 # Database connection
│ │
│ ├── controllers/
│ │ ├── playerController.js   # Player-related logic
│ │ └── tournamentController.js # Tournament-related logic
│ │
│ ├── models/
│ │ ├── Player.js             # Player schema
│ │ ├── Tournament.js         # Tournament schema
│ │ ├── Registration.js      # Registration schema
│ │ └── Score.js              # Score schema
│ │
│ ├── routes/
│ │ ├── playerRoutes.js       # Player API routes
│ │ └── tournamentRoutes.js   # Tournament API routes
│ │
│ ├── middleware/
│ │ ├── validate.js           # Validation middleware
│ │ ├── errorHandler.js       # Global error handler
│ │ └── notFound.js           # 404 handler
│ │
│ ├── validators/
│ │ ├── playerValidator.js    # Player validation rules
│ │ └── tournamentValidator.js # Tournament validation rules
│ │
│ ├── utils/
│ │ └── ApiError.js           # Custom error class
│ │
│ ├── app.js                  # Express app configuration
│ └── server.js               # Server entry point
│
├── .env.example              # Environment variables template
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tournament-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/tournament_db
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on the port specified in your `.env` file (default: 5000).

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Create Player

**POST** `/api/players`

Create a new player.

**Request Body:**
```json
{
  "name": "Sandeep",
  "email": "abc@gmail.com",
  "country": "India"
}
```

**Validation:**
- All fields are required
- Email must be valid and unique
- Name and country must be 2-50 characters

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Player created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6789012345",
    "name": "Sandeep",
    "email": "abc@gmail.com",
    "country": "India",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "__v": 0
  }
}
```

#### 2. Search Players

**GET** `/api/players/search?name=Sandeep`

Search players by name (case-insensitive).

**Query Parameters:**
- `name` (optional): Player name to search for

**Response (200 OK):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6789012345",
      "name": "Sandeep",
      "email": "abc@gmail.com",
      "country": "India",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### 3. Create Tournament

**POST** `/api/tournaments`

Create a new tournament.

**Request Body:**
```json
{
  "name": "PUBG Championship",
  "maxPlayers": 50
}
```

**Validation:**
- All fields are required
- maxPlayers must be greater than 0
- Tournament name must be 3-100 characters

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Tournament created successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6789012346",
    "name": "PUBG Championship",
    "maxPlayers": 50,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z",
    "__v": 0
  }
}
```

#### 4. Register Player for Tournament

**POST** `/api/tournaments/:id/register`

Register a player for a tournament.

**URL Parameters:**
- `id`: Tournament ID

**Request Body:**
```json
{
  "playerId": "65a1b2c3d4e5f6789012345"
}
```

**Validation:**
- Player must exist
- Tournament must exist
- Player cannot be already registered
- Tournament must not be full

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Player registered successfully"
}
```

#### 5. Submit Score

**POST** `/api/tournaments/:id/score`

Submit or update a player's score for a tournament.

**URL Parameters:**
- `id`: Tournament ID

**Request Body:**
```json
{
  "playerId": "65a1b2c3d4e5f6789012345",
  "score": 120
}
```

**Validation:**
- Player must be registered for the tournament
- Score must be >= 0
- If score exists, it will be updated; otherwise, a new score is created

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Score submitted successfully"
}
```

#### 6. Get Leaderboard

**GET** `/api/tournaments/:id/leaderboard`

Get the leaderboard for a tournament with pagination and sorting.

**URL Parameters:**
- `id`: Tournament ID

**Query Parameters:**
- `page` (optional, default: 1): Page number
- `limit` (optional, default: 10): Items per page
- `sort` (optional, default: desc): Sort order ('asc' or 'desc')
- `search` (optional): Search player by name

**Example:**
```
GET /api/tournaments/65a1b2c3d4e5f6789012346/leaderboard?page=1&limit=10&sort=desc&search=Sandeep
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "rank": 1,
      "playerName": "Sandeep",
      "country": "India",
      "score": 300
    },
    {
      "rank": 2,
      "playerName": "John",
      "country": "USA",
      "score": 250
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalItems": 2,
    "itemsPerPage": 10
  }
}
```

**Sorting Rules:**
- Default: Highest score first (descending)
- If scores are equal: Earlier submission gets higher rank

#### 7. Get Player Rank

**GET** `/api/tournaments/:id/player/:playerId`

Get a specific player's rank in a tournament.

**URL Parameters:**
- `id`: Tournament ID
- `playerId`: Player ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "playerName": "Sandeep",
    "rank": 4,
    "score": 180
  }
}
```

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

### Common Error Codes

- **400 Bad Request** - Validation errors, invalid input
- **404 Not Found** - Resource not found
- **409 Conflict** - Duplicate resource (e.g., duplicate email, duplicate registration)
- **500 Internal Server Error** - Server errors

### Example Error Response

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Player name is required",
    "Please provide a valid email"
  ]
}
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/tournament_db
```

### Variable Descriptions

- **PORT**: The port on which the server will run (default: 5000)
- **MONGO_URI**: MongoDB connection string

## Database Models

### Player
- `_id`: Unique identifier
- `name`: Player name (required, 2-50 characters)
- `email`: Player email (required, unique, valid email)
- `country`: Player country (required, 2-50 characters)
- `timestamps`: createdAt, updatedAt

### Tournament
- `_id`: Unique identifier
- `name`: Tournament name (required, 3-100 characters)
- `maxPlayers`: Maximum number of players (required, > 0)
- `timestamps`: createdAt, updatedAt

### Registration
- `player`: Reference to Player (required)
- `tournament`: Reference to Tournament (required)
- **Unique compound index**: (player, tournament)
- `timestamps`: createdAt, updatedAt

### Score
- `player`: Reference to Player (required)
- `tournament`: Reference to Tournament (required)
- `score`: Player score (required, >= 0)
- **Unique compound index**: (player, tournament)
- `timestamps`: createdAt, updatedAt

## Example Usage

### Complete Workflow Example

1. **Create a player:**
```bash
curl -X POST http://localhost:5000/api/players \
  -H "Content-Type: application/json" \
  -d '{"name":"Sandeep","email":"abc@gmail.com","country":"India"}'
```

2. **Create a tournament:**
```bash
curl -X POST http://localhost:5000/api/tournaments \
  -H "Content-Type: application/json" \
  -d '{"name":"PUBG Championship","maxPlayers":50}'
```

3. **Register player for tournament:**
```bash
curl -X POST http://localhost:5000/api/tournaments/{tournamentId}/register \
  -H "Content-Type: application/json" \
  -d '{"playerId":"{playerId}"}'
```

4. **Submit score:**
```bash
curl -X POST http://localhost:5000/api/tournaments/{tournamentId}/score \
  -H "Content-Type: application/json" \
  -d '{"playerId":"{playerId}","score":120}'
```

5. **Get leaderboard:**
```bash
curl http://localhost:5000/api/tournaments/{tournamentId}/leaderboard
```

6. **Get player rank:**
```bash
curl http://localhost:5000/api/tournaments/{tournamentId}/player/{playerId}
```

## Bonus Features

### Pagination for Leaderboard
Use `page` and `limit` query parameters to paginate leaderboard results.

### Search Player by Name
Use the `search` query parameter on the leaderboard endpoint to filter players by name.

### Sorting Leaderboard
Use the `sort` query parameter on the leaderboard endpoint:
- `sort=desc` (default): Highest score first
- `sort=asc`: Lowest score first

## Development

### Adding New Features

1. Add validators in `src/validators/`
2. Add controller logic in `src/controllers/`
3. Add routes in `src/routes/`
4. Update `src/app.js` if adding new route files

### Code Quality

- Uses ES Modules (import/export)
- Async/await for asynchronous operations
- Try/catch for error handling
- MVC architecture
- Reusable middleware and validators
- No code duplication

## License

ISC
