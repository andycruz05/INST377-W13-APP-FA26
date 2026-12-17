# Soccer Team Explorer

## Project Description

Soccer Team Explorer is a web application that allows users to search for soccer teams and view useful information about them in one place.

Users can search for a team, view basic team information, see the current squad, view match history from the 2024–25 season, and save favorite teams.

The application uses API Football to retrieve soccer data and Supabase to store favorite teams. The front end communicates with an Express and JavaScript backend, which handles requests to API Football and Supabase.

## Target Browsers

Soccer Team Explorer is designed to work on current versions of:

- Google Chrome on Windows and Android
- Microsoft Edge on Windows
- Mozilla Firefox
- Safari on macOS and iOS

The website also uses responsive CSS so it can be used on phones and tablets.

## Developer Manual

The Developer Manual can be found here:

[Developer Manual](docs/DEVELOPER_MANUAL.md)

---

# Developer Manual

## Audience

This documentation is intended for future developers who may take over or continue development of Soccer Team Explorer.

Developers are expected to understand technical concepts such as HTML, CSS, JavaScript, Node.js, Express, REST APIs, and databases. They are not expected to already understand the structure or design of this specific application.

## Installing the Application

Clone the GitHub repository to your computer.

Open the project folder in VS Code.

Install all required dependencies by running:

```bash
npm install
```

Create a `.env` file in the root project directory.

Add the following environment variables:

```text
FOOTBALL_API_KEY=YOUR_API_KEY
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_KEY=YOUR_SUPABASE_KEY
```

The `.env` file contains sensitive information and should not be uploaded to GitHub.

Make sure `.gitignore` contains:

```text
.env
node_modules
```

## Running the Application

Start the application locally by running:

```bash
npm start
```

The application should then be available at:

```text
http://localhost:3000
```

The Soccer Explorer page can be opened at:

```text
http://localhost:3000/soccer.html
```

The production version of the application is deployed using Vercel.

Vercel Deployment:

`[INSERT VERCEL LINK]`

GitHub Repository:

`[INSERT GITHUB LINK]`

## Testing

The project currently uses manual testing.

The backend endpoints can be tested using Insomnia or a web browser.

### Test Team Search

```text
GET /api/team?search=Arsenal
```

### Test Squad

```text
GET /api/squad?team=42
```

### Test Match History

```text
GET /api/fixtures?team=42
```

### Test Retrieving Favorites

```text
GET /api/favorites
```

### Test Adding a Favorite

```text
POST /api/favorites
```

Example JSON request body:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

The front end should also be tested by opening the Soccer Explorer page and completing the following actions:

1. Search for a soccer team.
2. Confirm that team information is displayed.
3. Confirm that the current squad is displayed.
4. Confirm that the player position chart is displayed.
5. Confirm that the 2024–25 match history is displayed.
6. Add a team to favorites.
7. Load the saved favorites.

## Server API

### GET /api/team

Retrieves soccer team information from API Football.

Example:

```text
/api/team?search=Arsenal
```

The endpoint returns information including the team name, logo, country, founding year, and stadium.

### GET /api/squad

Retrieves the current squad for a selected soccer team from API Football.

Example:

```text
/api/squad?team=42
```

The endpoint returns player information including player name, photo, age, position, and jersey number.

### GET /api/fixtures

Retrieves match history for a selected soccer team from API Football.

Example:

```text
/api/fixtures?team=42
```

The endpoint currently uses the 2024–25 season because the free API Football plan does not provide access to the current season. The endpoint returns the latest 10 available matches for the selected team.

### GET /api/favorites

Retrieves saved favorite teams from the Supabase database.

### POST /api/favorites

Adds a new favorite team to the Supabase database.

The request body should contain:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

## Known Bugs

- The same team can currently be added to favorites more than once.
- Misspelled or incomplete team names may return no results or unexpected results.
- API Football requests may fail if the daily API request limit is reached.
- Current season match data is not available through the free API Football plan.

## Future Development

Future development could include:

- Removing teams from favorites
- Preventing duplicate favorite teams
- User accounts with individual favorite lists
- Current season match information
- League standings
- More detailed player statistics
- Live match information
- Additional search and filtering options
