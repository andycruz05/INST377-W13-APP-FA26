# Soccer Team Explorer

## Project Description

Soccer Team Explorer is a web application that allows users to search for soccer teams and view information about them in one place.

Users can search for a team and view team information, current players, recent matches, and upcoming matches. Users can also save favorite teams.

The application uses API Football to retrieve soccer information and Supabase to store favorite teams.

## Target Browsers

Soccer Team Explorer is designed to work on current versions of:

Google Chrome

Microsoft Edge

Mozilla Firefox

Safari

The website also uses responsive CSS so it can be used on mobile browsers such as Safari on iOS and Chrome on Android.

## Developer Manual

The Developer Manual can also be found in:

`docs/DEVELOPER_MANUAL.md`

# Developer Manual

## Audience

This documentation is intended for future developers who may continue working on Soccer Team Explorer.

Developers should have a basic understanding of HTML, CSS, JavaScript, Node.js, Express, REST APIs, and databases. They do not need previous knowledge of this specific project.

## Installation

Clone the GitHub repository to your computer.

Open the project folder in VS Code.

Install the required dependencies by running:

```bash
npm install
```

Create a `.env` file in the root project folder.

The `.env` file should contain:

```text
FOOTBALL_API_KEY=YOUR_API_KEY
SUPABASE_URL=YOUR_SUPABASE_URL
SUPABASE_KEY=YOUR_SUPABASE_KEY
```

Do not upload the `.env` file to GitHub.

The `.gitignore` file should include:

```text
.env
node_modules
```

## Running the Application

To run the application locally, use:

```bash
npm start
```

The application will run at:

```text
http://localhost:3000
```

The main Soccer Explorer page can be opened at:

```text
http://localhost:3000/soccer.html
```

The deployed version of the application is hosted using Vercel.

Vercel Link:

`[INSERT VERCEL LINK]`

## Testing

The backend API endpoints can be tested using Insomnia.

The following requests can be tested:

```text
GET /api/team?search=Arsenal
```

```text
GET /api/squad?team=42
```

```text
GET /api/fixtures?team=42
```

```text
GET /api/favorites
```

```text
POST /api/favorites
```

The POST request should use JSON such as:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

The front end can also be tested by opening the Soccer Explorer page, searching for a team, viewing the returned information, saving the team as a favorite, and loading the favorite teams.

## Server API Endpoints

### GET /api/team

Retrieves soccer team information from API Football.

Example:

```text
/api/team?search=Arsenal
```

This endpoint returns information such as the team name, logo, country, and stadium.

### GET /api/squad

Retrieves the current squad for a selected soccer team from API Football.

Example:

```text
/api/squad?team=42
```

This endpoint returns player information such as player name, age, position, jersey number, and photo.

### GET /api/fixtures

Retrieves recent and upcoming fixtures for a selected soccer team from API Football.

Example:

```text
/api/fixtures?team=42
```

This endpoint returns match information including the teams, date, venue, match status, and score.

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

Searching for an incomplete or misspelled team name may return unexpected results or no results.

API Football requests may stop working if the daily API request limit is reached.

The same team can currently be added to favorites more than once.

## Future Development

Future improvements could include user accounts so each user has their own favorites.

The application could also add the ability to remove teams from favorites.

Other possible improvements include league standings, additional player statistics, live scores, more leagues, and additional search filters.