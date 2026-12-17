const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { createClient } = require("@supabase/supabase-js");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

// HOME PAGE
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );
});

// SEARCH FOR A TEAM
app.get("/api/team", async (req, res) => {
    const teamName = req.query.search;

    if (!teamName) {
        return res.status(400).json({
            error: "Team name is required"
        });
    }

    try {
        const response = await fetch(
            `https://v3.football.api-sports.io/teams?search=${encodeURIComponent(teamName)}`,
            {
                headers: {
                    "x-apisports-key": process.env.FOOTBALL_API_KEY
                }
            }
        );

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to retrieve team information"
        });
    }
});

// GET TEAM SQUAD
app.get("/api/squad", async (req, res) => {
    const teamID = req.query.team;

    if (!teamID) {
        return res.status(400).json({
            error: "Team ID is required"
        });
    }

    try {
        const response = await fetch(
            `https://v3.football.api-sports.io/players/squads?team=${teamID}`,
            {
                headers: {
                    "x-apisports-key": process.env.FOOTBALL_API_KEY
                }
            }
        );

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to retrieve squad"
        });
    }
});

// GET 2024-25 MATCH HISTORY
app.get("/api/fixtures", async (req, res) => {
    const teamID = req.query.team;

    if (!teamID) {
        return res.status(400).json({
            error: "Team ID is required"
        });
    }

    try {
        const response = await fetch(
            `https://v3.football.api-sports.io/fixtures?team=${teamID}&season=2024`,
            {
                headers: {
                    "x-apisports-key": process.env.FOOTBALL_API_KEY
                }
            }
        );

        const data = await response.json();

        const matches = (data.response || [])
            .sort((a, b) =>
                new Date(b.fixture.date) -
                new Date(a.fixture.date)
            )
            .slice(0, 10);

        res.json({
            matches: matches,
            errors: data.errors
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to retrieve fixtures"
        });
    }
});

// GET FAVORITES FROM SUPABASE
app.get("/api/favorites", async (req, res) => {
    const { data, error } = await supabase
        .from("favorites")
        .select("*");

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.json(data);
});

// ADD FAVORITE TO SUPABASE
app.post("/api/favorites", async (req, res) => {
    const {
        team_id,
        team_name,
        team_logo
    } = req.body;

    if (!team_id || !team_name) {
        return res.status(400).json({
            error: "Team information is required"
        });
    }

    const { data, error } = await supabase
        .from("favorites")
        .insert([
            {
                team_id,
                team_name,
                team_logo
            }
        ])
        .select();

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.json(data);
});

// RUN LOCALLY
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`App running on port ${PORT}`);
    });
}

module.exports = app;