# Developer Manual

## Audience

This manual is intended for future developers who may continue working on Soccer Team Explorer.

Developers should understand basic HTML, CSS, JavaScript, Node.js, Express, REST APIs, and databases. They do not need previous knowledge of this specific project.

## Installation

Clone the GitHub repository.

Open the project folder in VS Code.

Install the dependencies:

```bash
npm install
```

Create a `.env` file in the root of the project.

Add:

```text
FOOTBALL_API_KEY=YOUR_API_KEY
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_KEY=YOUR_SUPABASE_KEY
```

Make sure `.gitignore` contains:

```text
.env
node_modules
```

## Running the Application

Run:

```bash
npm start
```

The application will run locally at:

```text
http://localhost:3000
```

The Soccer Explorer page can be opened at:

```text
http://localhost:3000/soccer.html
```

## Testing

The backend API endpoints can be tested using Insomnia.

### Team Search

```text
GET /api/team?search=Arsenal
```

### Squad

```text
GET /api/squad?team=42
```

### Fixtures

```text
GET /api/fixtures?team=42
```

### Get Favorites

```text
GET /api/favorites
```

### Add Favorite

```text
POST /api/favorites
```

Example JSON body:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

## Server API Endpoints

### GET /api/team

Retrieves team information from API Football.

Example:

```text
/api/team?search=Arsenal
```

### GET /api/squad

Retrieves the current squad for a selected team from API Football.

Example:

```text
/api/squad?team=42
```

### GET /api/fixtures

Retrieves recent and upcoming matches for a selected team from API Football.

Example:

```text
/api/fixtures?team=42
```

### GET /api/favorites

Retrieves saved favorite teams from the Supabase database.

### POST /api/favorites

Adds a new favorite team to the Supabase database.

## Known Bugs

A misspelled or incomplete team name may return no results or unexpected results.

The same team can currently be added to favorites more than once.

API Football requests may fail if the daily API request limit is reached.

## Future Development

Future improvements could include:

- User accounts
- Removing teams from favorites
- League standings
- More player statistics
- Live scores
- More search and filtering options
