# Soccer Team Explorer

## Description

Soccer Team Explorer is a web application that allows users to
search for soccer teams and view team information, current players,
recent matches, and upcoming matches.

Users can also save favorite teams using a Supabase database.

Soccer information is provided by API Football.

## Target Browsers

The application is designed for current versions of:

Google Chrome

Microsoft Edge

Mozilla Firefox

Safari

The website also uses responsive CSS for mobile browsers.

## Developer Manual

See the Developer Manual below and in:

docs/DEVELOPER_MANUAL.md


# Developer Manual

## Audience

This manual is intended for future developers who may continue
development of Soccer Team Explorer.

The developer should understand general JavaScript, Node.js,
Express, REST APIs, HTML, CSS, and databases.

## Installation

Clone the GitHub repository.

Open the project folder.

Install dependencies:

npm install

Create a .env file containing:

FOOTBALL_API_KEY

SUPABASE_URL

SUPABASE_KEY

Run the application:

npm start

The local application will run at:

http://localhost:3000

## Tests

Backend API routes can be tested using Insomnia.

Test:

GET /api/team?search=Arsenal

GET /api/squad?team=42

GET /api/fixtures?team=42

GET /api/favorites

POST /api/favorites

The front end can also be tested by opening Soccer Explorer,
searching for a team, and saving it as a favorite.

## Server API

### GET /api/team

Retrieves team information from API Football.

Example:

/api/team?search=Arsenal

### GET /api/squad

Retrieves the current squad for a team from API Football.

Example:

/api/squad?team=42

### GET /api/fixtures

Retrieves recent and upcoming matches from API Football.

Example:

/api/fixtures?team=42

### GET /api/favorites

Retrieves saved favorite teams from Supabase.

### POST /api/favorites

Adds a favorite team to Supabase.

Expected JSON body:

{
    "team_id": 42,
    "team_name": "Arsenal",
    "team_logo": "URL"
}

## Known Bugs

Incorrect or incomplete team names may return unexpected search results.

API requests may fail if the API Football daily request limit
has been reached.

Saving the same team multiple times may create duplicate favorite
records.

## Future Development

Future development could include:

User accounts

Removing favorite teams

League standings

Player statistics

Live scores

More filtering options