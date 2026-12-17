# Developer Manual

## Audience

This documentation is intended for future developers who may take over or continue development of Soccer Team Explorer.

Developers are expected to understand technical concepts such as HTML, CSS, JavaScript, Node.js, Express, REST APIs, and databases. They are not expected to already understand the structure or design of this specific application.

## Installing the Application

Clone the GitHub repository to your computer.

Open the project folder in VS Code.

Install all required dependencies:

```bash
npm install
```

Create a `.env` file in the root project directory.

Add:

```text
FOOTBALL_API_KEY=YOUR_API_KEY
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_KEY=YOUR_SUPABASE_KEY
```

Do not upload the `.env` file to GitHub.

Make sure `.gitignore` contains:

```text
.env
node_modules
```

## Running the Application

Start the application locally:

```bash
npm start
```

The application should be available at:

```text
http://localhost:3000
```

The Soccer Explorer page can be accessed at:

```text
http://localhost:3000/soccer.html
```

The production version of the application is deployed through Vercel.

## Testing

The project currently uses manual testing.

Backend endpoints can be tested using Insomnia or a web browser.

### Team Search

```text
GET /api/team?search=Arsenal
```

### Squad

```text
GET /api/squad?team=42
```

### Match History

```text
GET /api/fixtures?team=42
```

### Retrieve Favorites

```text
GET /api/favorites
```

### Add Favorite

```text
POST /api/favorites
```

Example POST request body:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

The front end should also be manually tested by searching for a team, viewing team information, viewing the squad, viewing match history, adding a favorite, and loading favorites.

## Server API

### GET /api/team

Searches API Football for a soccer team.

Example:

```text
/api/team?search=Arsenal
```

The endpoint returns team information including the team name, logo, country, founding year, and stadium.

### GET /api/squad

Retrieves the current squad for a selected soccer team from API Football.

Example:

```text
/api/squad?team=42
```

The endpoint returns player names, photos, ages, positions, and jersey numbers.

### GET /api/fixtures

Retrieves match history for a selected soccer team from API Football.

Example:

```text
/api/fixtures?team=42
```

The endpoint uses the 2024 season, which represents the 2024–25 soccer season. The latest 10 available matches are returned.

The free API Football plan does not provide access to the current season, so current upcoming and recent matches are not currently available.

### GET /api/favorites

Retrieves all saved favorite teams from the Supabase `favorites` table.

### POST /api/favorites

Adds a new favorite team to the Supabase `favorites` table.

The endpoint expects the following information:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

## Known Bugs

- Duplicate teams can currently be added to the favorites table.
- Misspelled team searches may return no results.
- API Football requests may fail if the daily API request limit is reached.
- Current season match information is unavailable using the free API Football plan.

## Future Development

Future development could include:

- Adding the ability to remove favorite teams
- Preventing duplicate favorite teams
- Adding user accounts
- Giving each user their own favorites list
- Adding current season match information
- Adding league standings
- Adding more detailed player statistics
- Adding live scores
- Adding more search and filtering options
