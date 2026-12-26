
const fixtures = [
    // UPCOMING MATCHES
    {
        sport: "cricket",
        teams: "India vs England",
        score: "Match scheduled",
        info: "International ODI · 1st ODI",
        date: "28 Dec 2026",
        status: "upcoming"
    },
    {
        sport: "football",
        teams: "Manchester City vs Arsenal",
        score: "Match scheduled",
        info: "Premier League",
        date: "29 Dec 2026",
        status: "upcoming"
    },
    {
        sport: "kabaddi",
        teams: "Jaipur Panthers vs Bengaluru Bulls",
        score: "Match scheduled",
        info: "Pro Kabaddi League",
        date: "30 Dec 2026",
        status: "upcoming"
    },
    {
        sport: "basketball",
        teams: "Lakers vs Boston Celtics",
        score: "Match scheduled",
        info: "NBA Regular Season",
        date: "31 Dec 2026",
        status: "upcoming"
    },
    {
        sport: "tennis",
        teams: "Sinner vs Djokovic",
        score: "Match scheduled",
        info: "ATP Tour",
        date: "01 Jan 2027",
        status: "upcoming"
    },
    {
        sport: "badminton",
        teams: "Lakshya Sen vs Viktor Axelsen",
        score: "Match scheduled",
        info: "BWF World Tour",
        date: "02 Jan 2027",
        status: "upcoming"
    },

    // COMPLETED MATCHES
    {
        sport: "cricket",
        teams: "Australia vs South Africa",
        score: "245/8 - 248/6",
        info: "International ODI · Final result",
        date: "22 Dec 2026",
        status: "completed"
    },
    {
        sport: "football",
        teams: "Liverpool vs Chelsea",
        score: "2 - 1",
        info: "Premier League · Full time",
        date: "23 Dec 2026",
        status: "completed"
    },
    {
        sport: "kabaddi",
        teams: "Patna Pirates vs U Mumba",
        score: "35 - 30",
        info: "Pro Kabaddi League · Final",
        date: "23 Dec 2026",
        status: "completed"
    },
    {
        sport: "basketball",
        teams: "Warriors vs Lakers",
        score: "108 - 102",
        info: "NBA · Final",
        date: "24 Dec 2026",
        status: "completed"
    },
    {
        sport: "tennis",
        teams: "Alcaraz vs Medvedev",
        score: "6-4, 6-3",
        info: "ATP Tour · Completed",
        date: "24 Dec 2026",
        status: "completed"
    },
    {
        sport: "badminton",
        teams: "Shi Yu Qi vs Kunlavut Vitidsarn",
        score: "21-18, 21-16",
        info: "BWF Tour · Completed",
        date: "25 Dec 2026",
        status: "completed"
    }
];

const upcomingGrid = document.getElementById("upcomingGrid");
const completedGrid = document.getElementById("completedGrid");
const fixtureSearch = document.getElementById("fixtureSearch");

const upcomingCount = document.getElementById("upcomingCount");
const completedCount = document.getElementById("completedCount");

const upcomingLabel = document.getElementById("upcomingLabel");
const completedLabel = document.getElementById("completedLabel");

let selectedSport = "all";

// OPEN MATCH DETAILS
function openFixtureDetails(match) {
    const params = new URLSearchParams({
        sport: match.sport,
        teams: match.teams,
        score: match.score,
        info: match.info,
        date: match.date,
        status: match.status === "upcoming"
            ? "Upcoming · Demo"
            : "Completed · Demo"
    });

    window.location.href = `match-details.html?${params.toString()}`;
}

// CREATE FIXTURE CARD
function createFixtureCard(match) {
    const isUpcoming = match.status === "upcoming";

    return `
        <article class="fixture-card"
            data-match-sport="${match.sport}"
            data-match-teams="${match.teams}">

            <div class="fixture-card-top">
                <span class="fixture-sport-name">
                    ${match.sport.toUpperCase()}
                </span>

                <span class="fixture-status ${isUpcoming ? "status-upcoming" : "status-completed"}">
                    ${isUpcoming ? "UPCOMING" : "COMPLETED"}
                </span>
            </div>

            <h3 class="fixture-teams">${match.teams}</h3>

            <p class="fixture-score">${match.score}</p>

            <p class="fixture-card-info">${match.info}</p>

            <div class="fixture-card-bottom">
                <span>${isUpcoming ? "MATCH DATE" : "PLAYED ON"}</span>
                <span class="fixture-date">${match.date}</span>
            </div>

            <div class="fixture-card-action">
                View Match Details →
            </div>

        </article>
    `;
}

// RENDER FIXTURES
function renderFixtures() {

    const searchText = fixtureSearch.value.toLowerCase().trim();

    const filtered = fixtures.filter(match => {

        const sportMatches =
            selectedSport === "all" || match.sport === selectedSport;

        const searchMatches =
            match.teams.toLowerCase().includes(searchText) ||
            match.sport.toLowerCase().includes(searchText) ||
            match.info.toLowerCase().includes(searchText);

        return sportMatches && searchMatches;
    });

    const upcoming = filtered.filter(
        match => match.status === "upcoming"
    );

    const completed = filtered.filter(
        match => match.status === "completed"
    );

    upcomingCount.textContent = upcoming.length;
    completedCount.textContent = completed.length;

    upcomingLabel.textContent = `${upcoming.length} Matches`;
    completedLabel.textContent = `${completed.length} Matches`;

    upcomingGrid.innerHTML = upcoming.length
        ? upcoming.map(createFixtureCard).join("")
        : `<p class="fixture-empty">No upcoming matches found.</p>`;

    completedGrid.innerHTML = completed.length
        ? completed.map(createFixtureCard).join("")
        : `<p class="fixture-empty">No completed matches found.</p>`;

    // MAKE EVERY MATCH CARD CLICKABLE
    document.querySelectorAll(".fixture-card").forEach(card => {

        card.style.cursor = "pointer";

        card.addEventListener("click", () => {

            const match = fixtures.find(item =>
                item.sport === card.dataset.matchSport &&
                item.teams === card.dataset.matchTeams
            );

            if (match) {
                openFixtureDetails(match);
            }
        });

    });
}

// SPORT FILTERS
document.querySelectorAll(".fixture-filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".fixture-filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedSport = button.dataset.sport;

        renderFixtures();
    });

});

// SEARCH
fixtureSearch.addEventListener("input", renderFixtures);

// INITIAL DISPLAY
renderFixtures();
