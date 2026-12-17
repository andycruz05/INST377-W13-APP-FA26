# Soccer Team Explorer

## Project Description

Soccer Team Explorer is a web application that allows users to search for soccer teams and view team information in one place. Users can view team details, current players, recent matches, upcoming matches, and save favorite teams.

The application uses API Football to retrieve soccer data and Supabase to store favorite teams. The front end communicates with a JavaScript and Express backend, which handles requests to both API Football and Supabase.

## Target Browsers

Soccer Team Explorer is designed to work on current versions of:

- Google Chrome on Windows and Android
- Microsoft Edge on Windows
- Mozilla Firefox
- Safari on macOS and iOS

The website uses responsive CSS so that it can also be used on phones and tablets.

## Developer Manual

A separate copy of the Developer Manual can be found at:

`docs/DEVELOPER_MANUAL.md`

---

# Developer Manual

## Audience

This documentation is intended for future developers who may take over or continue development of Soccer Team Explorer.

Developers are expected to understand general web development concepts such as HTML, CSS, JavaScript, Node.js, Express, REST APIs, and databases. They are not expected to already understand the design or structure of this specific application.

## Installing the Application

First, clone the GitHub repository to your computer.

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

The `.env` file should not be uploaded to GitHub.

The `.gitignore` file should contain:

```text
.env
node_modules
```

## Running the Application

To start the application locally, run:

```bash
npm start
```

The application should then be available at:

```text
http://localhost:3000
```

The main Soccer Explorer page can be accessed at:

```text
http://localhost:3000/soccer.html
```

The production version of the project is deployed using Vercel.

## Testing

The application can be tested manually through the website and by testing the backend endpoints using Insomnia.

The following endpoints can be tested:

```text
GET /api/team?search=Arsenal
GET /api/squad?team=42
GET /api/fixtures?team=42
GET /api/favorites
POST /api/favorites
```

For the POST request, an example JSON body is:

```json
{
  "team_id": 42,
  "team_name": "Arsenal",
  "team_logo": "https://example.com/logo.png"
}
```

The front end should also be tested by searching for a soccer team, viewing the returned information, adding the team to favorites, and loading the favorites list.

## Server API

### GET /api/team

Retrieves soccer team information from API Football.

Example:

```text
/api/team?search=Arsenal
```

This endpoint returns information such as the team name, logo, country, and stadium.

### GET /api/squad

Retrieves the current squad for a selected team from API Football.

Example:

```text
/api/squad?team=42
```

This endpoint returns player information such as name, photo, age, position, and jersey number.

### GET /api/fixtures

Retrieves recent and upcoming matches for a selected team from API Football.

Example:

```text
/api/fixtures?team=42
```

This endpoint returns match information including teams, dates, venues, scores, and match status.

### GET /api/favorites

Retrieves all saved favorite teams from the Supabase database.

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

The same soccer team can currently be added to the favorites list more than once.

A misspelled or incomplete team name may return no results or unexpected results.

API Football requests may stop working temporarily if the API request limit is reached.

## Future Development

Future improvements could include:

- Allowing users to remove teams from favorites
- Preventing duplicate favorite teams
- Adding user accounts so each user has their own favorites
- Adding league standings
- Adding more detailed player statistics
- Adding live match information
- Adding more search and filtering options
