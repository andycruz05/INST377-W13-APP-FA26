let currentTeam = null;
let playerSwiper = null;
let positionChart = null;


// BUTTONS

const searchButton =
    document.getElementById("searchButton");

const loadFavoritesButton =
    document.getElementById("loadFavoritesButton");


if (searchButton) {
    searchButton.addEventListener(
        "click",
        searchTeam
    );
}


if (loadFavoritesButton) {
    loadFavoritesButton.addEventListener(
        "click",
        loadFavorites
    );
}


// SEARCH FOR TEAM

async function searchTeam() {

    const searchInput =
        document.getElementById("teamSearch");

    const teamName =
        searchInput.value.trim();

    const message =
        document.getElementById("message");


    if (!teamName) {

        message.textContent =
            "Enter a team name.";

        return;
    }


    message.textContent =
        "Loading...";


    try {

        const response = await fetch(
            `/api/team?search=${encodeURIComponent(teamName)}`
        );


        const data =
            await response.json();


        if (
            !data.response ||
            data.response.length === 0
        ) {

            message.textContent =
                "Team not found.";

            return;
        }


        currentTeam =
            data.response[0];


        displayTeam(currentTeam);


        const teamID =
            currentTeam.team.id;


        await Promise.all([
            loadSquad(teamID),
            loadFixtures(teamID)
        ]);


        message.textContent = "";


    } catch (error) {

        console.error(error);

        message.textContent =
            "Something went wrong.";

    }
}


// DISPLAY TEAM

function displayTeam(result) {

    const team =
        result.team;

    const venue =
        result.venue;

    const results =
        document.getElementById(
            "teamResults"
        );


    results.innerHTML = `

        <div class="team-card">

            <img
                src="${team.logo}"
                alt="${team.name}"
                class="team-logo"
            >

            <div>

                <h2>
                    ${team.name}
                </h2>

                <p>
                    <strong>
                        Country:
                    </strong>

                    ${team.country}
                </p>

                <p>
                    <strong>
                        Founded:
                    </strong>

                    ${team.founded || "Unknown"}
                </p>

                <p>
                    <strong>
                        Stadium:
                    </strong>

                    ${venue?.name || "Unknown"}
                </p>

                <p>
                    <strong>
                        City:
                    </strong>

                    ${venue?.city || "Unknown"}
                </p>

                <button id="favoriteButton">
                    Add to Favorites
                </button>

            </div>

        </div>
    `;


    document
        .getElementById("favoriteButton")
        .addEventListener(
            "click",
            saveFavorite
        );
}


// LOAD SQUAD

async function loadSquad(teamID) {

    try {

        const response =
            await fetch(
                `/api/squad?team=${teamID}`
            );


        const data =
            await response.json();


        console.log(
            "Squad data:",
            data
        );


        if (
            !data.response ||
            data.response.length === 0
        ) {

            return;
        }


        const players =
            data.response[0].players;


        displayPlayers(players);

        createPositionChart(players);


    } catch (error) {

        console.error(
            "Squad error:",
            error
        );

    }
}


// DISPLAY PLAYERS WITH SWIPER

function displayPlayers(players) {

    const section =
        document.getElementById(
            "playerSection"
        );

    const slides =
        document.getElementById(
            "playerSlides"
        );


    section.classList.remove(
        "hidden"
    );


    slides.innerHTML = "";


    players.forEach(player => {

        slides.innerHTML += `

            <div
                class="swiper-slide player-card"
            >

                <img
                    src="${player.photo}"
                    alt="${player.name}"
                >

                <h3>
                    ${player.name}
                </h3>

                <p>
                    ${player.position}
                </p>

                <p>
                    Number:
                    ${player.number || "N/A"}
                </p>

                <p>
                    Age:
                    ${player.age || "N/A"}
                </p>

            </div>
        `;

    });


    if (playerSwiper) {

        playerSwiper.destroy(
            true,
            true
        );

    }


    playerSwiper =
        new Swiper(
            ".playerSwiper",
            {

                slidesPerView: 1,

                spaceBetween: 20,

                navigation: {

                    nextEl:
                        ".swiper-button-next",

                    prevEl:
                        ".swiper-button-prev"

                },

                breakpoints: {

                    700: {

                        slidesPerView: 2

                    },

                    1000: {

                        slidesPerView: 3

                    }

                }

            }
        );
}


// CHART.JS

function createPositionChart(players) {

    const section =
        document.getElementById(
            "chartSection"
        );


    section.classList.remove(
        "hidden"
    );


    const counts = {

        Goalkeeper: 0,

        Defender: 0,

        Midfielder: 0,

        Attacker: 0

    };


    players.forEach(player => {

        if (
            counts[player.position] !==
            undefined
        ) {

            counts[player.position]++;

        }

    });


    if (positionChart) {

        positionChart.destroy();

    }


    const context =
        document
            .getElementById(
                "positionChart"
            )
            .getContext("2d");


    positionChart =
        new Chart(
            context,
            {

                type: "bar",

                data: {

                    labels:
                        Object.keys(
                            counts
                        ),

                    datasets: [

                        {

                            label:
                                "Number of Players",

                            data:
                                Object.values(
                                    counts
                                )

                        }

                    ]

                },

                options: {

                    responsive: true,

                    scales: {

                        y: {

                            beginAtZero:
                                true,

                            ticks: {

                                precision:
                                    0

                            }

                        }

                    }

                }

            }
        );
}


// LOAD MATCH HISTORY

async function loadFixtures(teamID) {

    try {

        const response =
            await fetch(
                `/api/fixtures?team=${teamID}`
            );


        const data =
            await response.json();


        console.log(
            "Fixture data:",
            data
        );


        const section =
            document.getElementById(
                "matchSection"
            );


        section.classList.remove(
            "hidden"
        );


        displayMatches(
            data.matches
        );


    } catch (error) {

        console.error(
            "Fixture error:",
            error
        );

    }
}


// DISPLAY MATCHES

function displayMatches(matches) {

    const container =
        document.getElementById(
            "matches"
        );


    container.innerHTML = "";


    if (
        !matches ||
        matches.length === 0
    ) {

        container.innerHTML =
            "<p>No matches available.</p>";

        return;
    }


    matches.forEach(match => {

        const date =
            new Date(
                match.fixture.date
            ).toLocaleDateString();


        container.innerHTML += `

            <div class="match-card">

                <p>
                    <strong>
                        ${match.league.name}
                    </strong>
                </p>

                <p>
                    ${date}
                </p>

                <p>

                    ${match.teams.home.name}

                    <strong>

                        ${match.goals.home}

                        -

                        ${match.goals.away}

                    </strong>

                    ${match.teams.away.name}

                </p>

                <p>

                    ${match.fixture.venue?.name
                        || "Venue unavailable"}

                </p>

            </div>
        `;

    });
}


// SAVE FAVORITE

async function saveFavorite() {

    if (!currentTeam) {

        return;

    }


    const team =
        currentTeam.team;


    try {

        const response =
            await fetch(
                "/api/favorites",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({

                            team_id:
                                team.id,

                            team_name:
                                team.name,

                            team_logo:
                                team.logo

                        })

                }
            );


        const result =
            await response.json();


        console.log(
            "Favorite saved:",
            result
        );


        loadFavorites();


    } catch (error) {

        console.error(
            "Favorite error:",
            error
        );

    }
}


// LOAD FAVORITES

async function loadFavorites() {

    try {

        const response =
            await fetch(
                "/api/favorites"
            );


        const favorites =
            await response.json();


        const container =
            document.getElementById(
                "favorites"
            );


        container.innerHTML = "";


        if (
            !favorites ||
            favorites.length === 0
        ) {

            container.innerHTML =
                "<p>No favorites saved.</p>";

            return;
        }


        favorites.forEach(team => {

            container.innerHTML += `

                <div class="favorite-card">

                    <img
                        src="${team.team_logo}"
                        alt="${team.team_name}"
                    >

                    <span>

                        ${team.team_name}

                    </span>

                </div>
            `;

        });


    } catch (error) {

        console.error(
            "Favorites error:",
            error
        );

    }
}