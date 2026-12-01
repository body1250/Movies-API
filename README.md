# Movies API

A RESTful movies and watchlist API built with Node.js, Express, Sequelize, SQLite, and JWT authentication.

The API supports user registration and login, administrator-managed movies, comments and nested replies, reply counts, and per-user watchlists.

## Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Requirements](#requirements)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the API](#running-the-api)
- [Authentication](#authentication)
- [API Reference](#api-reference)
  - [Health Check](#health-check)
  - [Authentication Routes](#authentication-routes)
  - [Movie Routes](#movie-routes)
  - [Comment Routes](#comment-routes)
  - [Watchlist Routes](#watchlist-routes)
- [Request and Response Examples](#request-and-response-examples)
- [Database and Models](#database-and-models)
- [Error Responses](#error-responses)
- [Development](#development)
- [Implementation Notes](#implementation-notes)
- [License](#license)

## Features

- Register and authenticate users with bcrypt password hashing
- Sign JWT tokens for protected routes
- Create, list, retrieve, update, and delete movies
- Restrict movie mutations to administrator users
- Add comments to movies
- Create replies to existing comments
- Count a comment's direct and nested replies
- Add, list, and remove movies in a user-specific watchlist
- Initialize a default administrator account on database startup
- Request validation with `express-validator`
- Automatic SQLite schema synchronization through Sequelize

## Technology Stack

- [Node.js](https://nodejs.org/) with ES modules
- [Express](https://expressjs.com/) 5
- [Sequelize](https://sequelize.org/) 6
- [SQLite](https://www.sqlite.org/) 3
- [JSON Web Tokens](https://github.com/auth0/node-jsonwebtoken)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- [express-validator](https://express-validator.github.io/)
- [Morgan](https://github.com/expressjs/morgan)

## Project Structure

```text
Movies-API/
├── controllers/
│   ├── auth.controllers.js
│   ├── comments.controller.js
│   ├── movie.controller.js
│   └── watchlist.controller.js
├── middlewares/
│   ├── amdin.middleware.js
│   ├── auth.middleware.js
│   ├── comment.middleware.js
│   ├── movieid.middleware.js
│   └── validator.middleware.js
├── models/
│   ├── comments.model.js
│   ├── index.js
│   ├── movies.model.js
│   ├── users.model.js
│   └── watchlist.model.js
├── routes/
│   ├── auth.route.js
│   ├── comments.route.js
│   ├── movie.route.js
│   └── watchlis.route.js
├── utils/
│   ├── admin.js
│   ├── db.js
│   └── helpers.js
├── validators/
│   ├── auth.validator.js
│   ├── comment.validator.js
│   └── movie.validator.js
├── index.js
├── package.json
├── package-lock.json
├── .env.example
└── your_database.sqlite
```

## Requirements

- Node.js 20.6 or newer
- npm
- A local SQLite environment

The start script uses Node.js's `--env-file=.env` option, which requires a compatible Node.js release.

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd Movies-API
npm install
```

On Windows PowerShell, run the same commands from the repository directory.

## Configuration

Create a `.env` file in the repository root:

```dotenv
PORT=3000
DB_FILE_NAME=./your_database.sqlite
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_PASSWORD=replace-with-a-secure-password
ADMIN_EMAIL=admin@example.com
```

Copy [.env.example](.env.example) to get started:

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS/Linux**

```bash
cp .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | HTTP port. Defaults to `3000`. |
| `DB_FILE_NAME` | Yes | SQLite database file path used by Sequelize. |
| `JWT_SECRET` | Yes | Secret used to sign and verify JWT tokens. Use a strong, private value. |
| `ADMIN_PASSWORD` | Yes | Password for the generated default administrator. |
| `ADMIN_EMAIL` | Yes | Email for the generated default administrator. |

Never commit `.env` or a real JWT secret. The repository ignores `.env`, `.env.*`, SQLite files, and log files through `.gitignore`.

On startup, the API synchronizes the Sequelize models and creates the default administrator only when no user with `isAdmin: true` exists.

## Running the API

Start the API with file watching enabled:

```bash
npm start
```

The server is available at:

```text
http://localhost:3000
```

The application uses `node --env-file=.env --watch index.js`, so it restarts when watched source files change.

## Authentication

Registration and login return a JWT. Protected endpoints require the token in the `Authorization` header:

```http
Authorization: <jwt-token>
```

This API currently expects the raw token, not `Bearer <jwt-token>`.

```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: <jwt-token>"
```

JWT middleware behavior:

| Missing or invalid credential | HTTP status |
| --- | --- |
| No `Authorization` header | `401 Unauthorized` |
| Invalid or expired token | `403 Forbidden` |

Administrator-only movie mutation endpoints require both authentication and `isAdmin: true` for the user.

## API Reference

Base URL:

```text
http://localhost:3000/api
```

### Health Check

#### `GET /`

Check whether the server is reachable.

**Response: `200 OK`**

```json
{
  "message": "everything is okay"
}
```

### Authentication Routes

Base path: `/api/auth`

#### `POST /api/auth/register`

Create a regular user and return a JWT.

**Request body**

```json
{
  "name": "alex",
  "email": "alex@example.com",
  "password": "a-secure-password"
}
```

**Response: `201 Created`**

```json
{
  "token": "<jwt-token>",
  "user": {
    "id": 1,
    "name": "alex"
  }
}
```

Both `email` and `name` must be unique. The password is hashed with bcrypt before storage.

#### `POST /api/auth/login`

Authenticate a user.

**Request body**

```json
{
  "email": "alex@example.com",
  "password": "a-secure-password"
}
```

**Response: `200 OK`**

```json
{
  "user": {
    "id": 1,
    "name": "alex",
    "email": "alex@example.com",
    "token": "<jwt-token>"
  }
}
```

#### `GET /api/auth/me`

Return the authenticated user's profile.

**Authentication:** Required

**Response: `200 OK`**

```json
{
  "id": 1,
  "name": "alex",
  "email": "alex@example.com"
}
```

### Movie Routes

Base path: `/api/movies`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/movies` | Public | List all movies |
| `GET` | `/api/movies/:movieId` | Public | Get a movie |
| `POST` | `/api/movies` | Administrator | Create a movie |
| `PUT` | `/api/movies/:movieId` | Administrator | Replace a movie's fields |
| `DELETE` | `/api/movies/:movieId` | Administrator | Delete a movie |

#### `GET /api/movies`

**Response: `201 Created`**

The response is an array of movie records:

```json
[
  {
    "id": 1,
    "name": "Example Movie",
    "genre": "Drama",
    "releaseDate": "2025-01-15T00:00:00.000Z",
    "createdAt": "2026-01-01T12:00:00.000Z",
    "updatedAt": "2026-01-01T12:00:00.000Z"
  }
]
```

#### `GET /api/movies/:movieId`

Retrieve a movie by numeric ID.

#### `POST /api/movies`

Create a movie.

**Authentication:** Administrator required

**Request body**

```json
{
  "name": "Example Movie",
  "genre": "Drama",
  "releaseDate": 2025
}
```

`releaseDate` is validated as numeric. Sequelize stores it as a date field.

#### `PUT /api/movies/:movieId`

Update a movie's `name`, `genre`, and `releaseDate`.

**Authentication:** Administrator required

**Request body**

```json
{
  "name": "Updated Movie",
  "genre": "Sci-Fi",
  "releaseDate": 2026
}
```

#### `DELETE /api/movies/:movieId`

Delete a movie.

**Authentication:** Administrator required

**Response: `204 No Content`**

The response body is empty.

### Comment Routes

Base path: `/api/comments`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/comments/:movieId` | Authenticated | Add a comment |
| `POST` | `/api/comments/:movieId/:commentId` | Authenticated | Reply to a comment |
| `GET` | `/api/comments/:movieId` | Public | List comments for a movie |
| `GET` | `/api/comments/:movieId/:commentId` | Public | Count replies on a comment |

#### `POST /api/comments/:movieId`

**Authentication:** Required

**Request body**

```json
{
  "rating": 5,
  "text": "Excellent movie."
}
```

#### `POST /api/comments/:movieId/:commentId`

Reply to an existing comment.

**Authentication:** Required

**Request body**

```json
{
  "rating": 4,
  "text": "I agree."
}
```

#### `GET /api/comments/:movieId`

**Response: `200 OK`**

```json
{
  "count": 2,
  "comments": [
    {
      "id": 1,
      "rating": 5,
      "text": "Excellent movie.",
      "replyOn": null,
      "userId": 1,
      "movieId": "1",
      "user": {
        "id": 1,
        "name": "alex"
      },
      "movie": {
        "id": 1,
        "name": "Example Movie"
      }
    }
  ]
}
```

#### `GET /api/comments/:movieId/:commentId`

Recursively counts all comments that reply to the supplied comment and replies beneath those comments.

**Response: `200 OK`**

```json
3
```

### Watchlist Routes

Base path: `/api/watchlist`

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/watchlist/:movieId` | Authenticated | Add a movie |
| `GET` | `/api/watchlist` | Authenticated | List the current user's watchlist |
| `DELETE` | `/api/watchlist/:movieId` | Authenticated | Remove a movie |

All watchlist routes use the authenticated JWT user ID.

#### `POST /api/watchlist/:movieId`

Add a movie to the current user's watchlist.

**Authentication:** Required

**Response: `201 Created`**

```json
{
  "id": 1,
  "movieId": 1,
  "userId": 1
}
```

Adding an existing watchlist entry returns a success JSON object with a message instead of creating a duplicate.

#### `GET /api/watchlist`

**Authentication:** Required

**Response: `200 OK`**

```json
[
  {
    "id": 1,
    "movieId": 1,
    "userId": 1,
    "movie": {
      "id": 1,
      "name": "Example Movie"
    }
  }
]
```

#### `DELETE /api/watchlist/:movieId`

**Authentication:** Required

**Response: `204 No Content`**

The response body is empty.

## Request and Response Examples

### Register

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"alex\",\"email\":\"alex@example.com\",\"password\":\"a-secure-password\"}"
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"alex@example.com\",\"password\":\"a-secure-password\"}"
```

### Create a Movie as an Administrator

```bash
curl -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -H "Authorization: <admin-jwt-token>" \
  -d "{\"name\":\"Example Movie\",\"genre\":\"Drama\",\"releaseDate\":2025}"
```

### Add to Watchlist

```bash
curl -X POST http://localhost:3000/api/watchlist/1 \
  -H "Authorization: <jwt-token>"
```

### PowerShell Equivalent

```powershell
$body = @{
  name = "Example Movie"
  genre = "Drama"
  releaseDate = 2025
} | ConvertTo-Json

Invoke-RestMethod `
  -Uri "http://localhost:3000/api/movies" `
  -Method Post `
  -Headers @{ Authorization = "<admin-jwt-token>" } `
  -ContentType "application/json" `
  -Body $body
```

## Database and Models

Sequelize automatically synchronizes these models at startup:

### Users

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | Integer | Primary key |
| `name` | String | Required, unique |
| `email` | String | Required, unique |
| `password` | String | Required, bcrypt hash |
| `isAdmin` | Boolean | Defaults to `false` |

### Movies

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | Integer | Primary key |
| `name` | String | Required |
| `genre` | String | Required |
| `releaseDate` | Date | Required |

### Comments

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | Integer | Primary key |
| `rating` | Integer | Required |
| `text` | String | Required |
| `replyOn` | Integer | Optional parent comment ID |
| `userId` | String | Required |
| `movieId` | String | Required |

### Watchlist

| Field | Type | Constraints |
| --- | --- | --- |
| `id` | Integer | Primary key |
| `movieId` | Integer | Required |
| `userId` | Integer | Required |

Relationships:

- A user can create many comments.
- A user can have many watchlist entries.
- A movie can have many comments and watchlist entries.
- Comments belong to a user and a movie.
- Watchlist entries belong to a user and a movie.

## Error Responses

Validation failures use:

```json
{
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "email is required",
      "path": "email",
      "location": "body"
    }
  ]
}
```

Common top-level responses:

| Status | Example |
| --- | --- |
| `400` | Duplicate email/name or validation failure |
| `401` | Missing authentication |
| `403` | Invalid token or non-administrator access |
| `404` | Route, user, movie, or comment not found |
| `500` | Unexpected server error |

The root 404 handler returns:

```json
{
  "error": "This page is not found"
}
```

## Development

### Scripts

```json
{
  "start": "node --env-file=.env --watch index.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

Start in watch mode:

```bash
npm start
```

There is currently no automated test suite configured. The `npm test` script is a placeholder and exits with an error.

### Code Organization

- `routes/` declares endpoint paths and middleware order.
- `controllers/` performs database operations and sends HTTP responses.
- `models/` defines Sequelize schemas and associations.
- `middlewares/` handles authentication, authorization, validation, and resource checks.
- `validators/` declares request-body validation rules.
- `utils/` contains database initialization, JWT helpers, and default-admin setup.

## Implementation Notes

- Protected routes accept a raw JWT in the `Authorization` header.
- Asynchronous route handlers are wrapped by the shared `asynchandler` middleware.
- Movie routes consistently use `:movieId`.
- Missing movies and comments return `404` responses.
- Movie deletion and watchlist removal return `204 No Content`.
- Sequelize initializes the SQLite schema with `sync()`; no migration system is currently included.
- The repository has no automated test suite or production process manager configured.

## License

This project declares the `ISC` license in `package.json`. Add a `LICENSE` file if redistributing the project and ensure the license choice is appropriate for the repository.
