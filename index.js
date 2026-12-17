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
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// SEARCH FOR TEAM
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
        res.status(500).json({
            error: "Unable to retrieve team"
        });
    }
});

// GET CURRENT SQUAD
app.get("/api/squad", async (req, res) => {
    const teamID = req.query.team;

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
        res.status(500).json({
            error: "Unable to retrieve squad"
        });
    }
});

// GET RECENT AND UPCOMING MATCHES
app.get("/api/fixtures", async (req, res) => {
    const teamID = req.query.team;

    try {
        const headers = {
            "x-apisports-key": process.env.FOOTBALL_API_KEY
        };

        const upcomingResponse = await fetch(
            `https://v3.football.api-sports.io/fixtures?team=${teamID}&next=5`,
            { headers }
        );

        const recentResponse = await fetch(
            `https://v3.football.api-sports.io/fixtures?team=${teamID}&last=5`,
            { headers }
        );

        const upcomingData = await upcomingResponse.json();
        const recentData = await recentResponse.json();

        res.json({
            upcoming: upcomingData.response,
            recent: recentData.response
        });

    } catch (error) {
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