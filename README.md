# Quote Generator

An introduction to frontend and backend development. A simple Express backend serves random quotes from One Piece, and a frontend fetches and displays them.

## Project Structure

- `backend/` - Express server that stores the quotes and serves them
- `frontend/` - the web page (HTML, CSS and JavaScript) that displays them

## How to Run

1. Start the backend:
   ```
   cd backend
   npm install
   node server.js
   ```
2. Open `frontend/index.html` in your browser.

## API

- `GET /` - returns a random quote as JSON with the keys `quote` and `author`
- `POST /` - adds a new quote. Send JSON with the keys `quote` and `author`. Returns `ok` if successful.
