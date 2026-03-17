# NCAA Betting Guide Rebuild

This is a clean Next.js rebuild designed to fix the Vercel production issue where team data and odds feed stayed on Loading.

## What changed
- Removed browser-side scraping and third-party frontend fetches.
- Moved all data access behind server-side route handlers.
- Added local seed JSON so the app always renders on Vercel.
- Added a /api/health route for quick deploy validation.
- Added optional environment-variable overrides so you can replace the seed data later without changing code.

## Deploy
1. Create a fresh GitHub repo or replace the old one.
2. Upload every file from this project.
3. Push to GitHub.
4. Import the repo into Vercel.
5. Deploy.
6. After deploy, open /api/health and confirm it returns JSON.

## Optional environment variables
- TEAM_DATA_JSON
- ODDS_DATA_JSON

Each one should contain a valid JSON array string matching the shape used in the seed files.

## Why this should stop the production failure
Next.js route handlers are the built-in way to create server endpoints in the app directory, Vercel Functions are intended for server-side code like API access, and environment variable changes require a new deployment before they take effect. citeturn931906search0turn931906search15turn931906search3
