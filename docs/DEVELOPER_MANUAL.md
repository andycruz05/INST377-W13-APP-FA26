# Developer Manual

## Audience

This documentation is intended for future developers who may take over or continue development of Soccer Team Explorer.

Developers are expected to understand general web development concepts such as HTML, CSS, JavaScript, Node.js, Express, REST APIs, and databases. They are not expected to already understand the design or structure of this specific application.

## Installing the Application

Clone the GitHub repository and open the project folder in VS Code.

Install all dependencies:

```bash
npm install
```

Create a `.env` file in the root project directory containing:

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

Start the application with:

```bash
npm start
```

The local server runs at:

```text
http://localhost:3000
```

The Soccer Explorer page is available at:

```text
http://localhost:3000/soccer.html
```

## Testing

The backend can be tested using Insomnia.

```text
GET /api/team?search=Arsenal
GET /api/squad?team=42
GET /api/fixtures?team=42
GET /api/favorites
POST /api/favorites
```

Example POST body:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

The front end should also be tested by searching for a team, viewing team information, saving a favorite, and loading saved favorites.

## Server API

### GET /api/team

Retrieves team information from API Football.

### GET /api/squad

Retrieves the current squad for a selected team from API Football.

### GET /api/fixtures

Retrieves recent and upcoming matches for a selected team from API Football.

### GET /api/favorites

Retrieves favorite teams stored in Supabase.

### POST /api/favorites

Adds a new favorite team to Supabase.

## Known Bugs

- Duplicate teams can currently be added to favorites.
- Misspelled searches may return no results.
- API requests can fail if the API Football request limit is reached.

## Future Development

Future development could include:

- Removing favorites
- Preventing duplicate favorites
- User accounts
- League standings
- More detailed player statistics
- Live scores
- Additional search and filtering features
