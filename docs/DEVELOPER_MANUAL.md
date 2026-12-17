### GET /api/fixtures

Retrieves match history for a selected soccer team from API Football.

Example:

`GET /api/fixtures?team=42`

The endpoint currently uses the 2024–25 season because the free API Football plan does not provide access to the current season. The endpoint returns the latest 10 available matches for the selected team.

## Known Bugs

- The same team can currently be added to favorites more than once.
- Misspelled team names may return no results.
- API Football requests may fail if the daily request limit is reached.
- Current season match data is not available using the free API plan.

## Future Development

Future improvements could include:

- Current season match information
- Removing favorite teams
- Preventing duplicate favorites
- User accounts
- League standings
- More detailed player statistics
- Live scores
- More search and filtering options
