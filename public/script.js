let currentTeam = null;

async function searchTeam() {
    const teamName =
        document.getElementById("teamSearch").value;

    const response = await fetch(
        `/api/team?search=${teamName}`
    );

    const data = await response.json();

    if (data.response.length === 0) {
        document.getElementById("teamResults").innerHTML =
            "<p>Team not found.</p>";
        return;
    }

    currentTeam = data.response[0];

    const team = currentTeam.team;
    const venue = currentTeam.venue;

    document.getElementById("teamResults").innerHTML = `
        <h2>${team.name}</h2>

        <img
            src="${team.logo}"
            width="100"
            alt="${team.name}"
        >

        <p>Country: ${team.country}</p>
        <p>Stadium: ${venue.name}</p>
        <p>City: ${venue.city}</p>

        <button onclick="saveFavorite()">
            Add to Favorites
        </button>
    `;
}

async function saveFavorite() {
    if (!currentTeam) {
        return;
    }

    const team = currentTeam.team;

    await fetch("/api/favorites", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            team_id: team.id,
            team_name: team.name,
            team_logo: team.logo
        })
    });

    loadFavorites();
}

async function loadFavorites() {
    const response = await fetch("/api/favorites");

    const favorites = await response.json();

    const favoritesDiv =
        document.getElementById("favorites");

    favoritesDiv.innerHTML = "";

    favorites.forEach(team => {
        favoritesDiv.innerHTML += `
            <div>
                <img
                    src="${team.team_logo}"
                    width="50"
                    alt="${team.team_name}"
                >
                ${team.team_name}
            </div>
        `;
    });
}