const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const { createClient } = require("@supabase/supabase-js");

dotenv.config();

const app = express();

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

// GET DATA FROM API-FOOTBALL
app.get("/api/team", async (req, res) => {
    const teamName = req.query.search;

    try {
        const response = await fetch(
            `https://v3.football.api-sports.io/teams?search=${teamName}`,
            {
                headers: {
                    "x-apisports-key": process.env.FOOTBALL_API_KEY
                }
            }
        );

        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: "Unable to get team data" });
    }
});

// GET FAVORITES FROM SUPABASE
app.get("/api/favorites", async (req, res) => {
    const { data, error } = await supabase
        .from("favorites")
        .select("*");

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.json(data);
});

// ADD FAVORITE TO SUPABASE
app.post("/api/favorites", async (req, res) => {
    const { team_id, team_name, team_logo } = req.body;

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
        return res.status(500).json({ error: error.message });
    }

    res.json(data);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`App running on port ${PORT}`);
});
