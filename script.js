
const matches = [
    {
        sport: "cricket",
        name: "India vs Australia",
        score: "156/3 • 15.2 overs",
        info: "3rd ODI | India batting",
        status: "live",
        competition: "International Cricket"
    },
    {
        sport: "football",
        name: "Arsenal vs Liverpool",
        score: "2 – 1",
        info: "Premier League | 2nd half",
        status: "live",
        competition: "Premier League"
    },
    {
        sport: "kabaddi",
        name: "Jaipur Pink Panthers vs Patna Pirates",
        score: "28 – 24",
        info: "Pro Kabaddi League | 2nd half",
        status: "live",
        competition: "Pro Kabaddi League"
    },
    {
        sport: "basketball",
        name: "Lakers vs Warriors",
        score: "Starts at 8:30 PM",
        info: "NBA | Today",
        status: "upcoming",
        competition: "NBA"
    },
    {
        sport: "tennis",
        name: "Sinner vs Alcaraz",
        score: "Starts at 9:00 PM",
        info: "ATP Tour | Today",
        status: "upcoming",
        competition: "ATP Tour"
    },
    {
        sport: "badminton",
        name: "Axelsen vs Shi Yu Qi",
        score: "Starts at 10:15 PM",
        info: "BWF Tour | Today",
        status: "upcoming",
        competition: "BWF Tour"
    }
];

const liveContainer = document.getElementById("liveMatches");
const upcomingContainer = document.getElementById("upcomingMatches");
const searchInput = document.getElementById("searchInput");

let selectedSport = "all";

// CREATE MATCH CARD
function createMatchCard(match) {

    const matchIndex = matches.indexOf(match);

    return `
        <article class="match-card">

            <div class="card-top">
                <span class="sport-name">
                    ${match.sport.toUpperCase()}
                </span>

                ${match.status === "live"
                    ? '<span class="live-badge">● LIVE</span>'
                    : ''}
            </div>

            <h3>${match.name}</h3>

            <p class="match-score">${match.score}</p>

            <p class="match-info">${match.info}</p>

            <div class="card-bottom">
                <button class="view-match"
                    data-match="${matchIndex}">
                    VIEW MATCH →
                </button>
            </div>

        </article>
    `;
}

// DISPLAY MATCHES
function displayMatches() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredMatches = matches.filter(match => {

        const matchesSport =
            selectedSport === "all" || match.sport === selectedSport;

        const matchesSearch =
            match.name.toLowerCase().includes(searchText) ||
            match.sport.toLowerCase().includes(searchText) ||
            match.competition.toLowerCase().includes(searchText);

        return matchesSport && matchesSearch;
    });

    const liveMatches = filteredMatches.filter(
        match => match.status === "live"
    );

    const upcomingMatches = filteredMatches.filter(
        match => match.status === "upcoming"
    );

    liveContainer.innerHTML = liveMatches.length
        ? liveMatches.map(createMatchCard).join("")
        : '<p class="match-info">No matching live matches found.</p>';

    upcomingContainer.innerHTML = upcomingMatches.length
        ? upcomingMatches.map(createMatchCard).join("")
        : '<p class="match-info">No matching upcoming matches found.</p>';
}

// SHOW ALL SPORTS
const showAllButton = document.getElementById("showAllSports");

showAllButton.addEventListener("click", () => {

    selectedSport = "all";

    document.querySelectorAll(".sport-btn").forEach(button => {
        button.classList.remove("active");
    });

    showAllButton.classList.add("active");

    displayMatches();
});

// SPORT FILTERS
document.querySelectorAll(".sport-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".sport-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        showAllButton.classList.remove("active");

        selectedSport = button.dataset.sport;

        displayMatches();
    });
});

// SEARCH
searchInput.addEventListener("input", displayMatches);

// OPEN MATCH DETAILS PAGE
document.addEventListener("click", event => {

    const button = event.target.closest(".view-match");

    if (!button) return;

    const match = matches[Number(button.dataset.match)];

    if (!match) return;

    const params = new URLSearchParams({
        sport: match.sport,
        teams: match.name,
        score: match.status === "upcoming"
            ? "Match scheduled"
            : match.score,
        info: `${match.competition} · ${match.info}`,
        date: "Today",
        status: match.status === "live"
            ? "Live · Demo"
            : "Upcoming · Demo"
    });

    window.location.href =
        `match-details.html?${params.toString()}`;

});

// INITIAL DISPLAY
displayMatches();
