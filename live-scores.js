
const liveMatches = [
    {
        sport: "cricket",
        teams: "India vs Australia",
        score: "156/3 vs 120/6",
        info: "3rd ODI · India batting · 15.2 overs",
        competition: "International Cricket"
    },
    {
        sport: "football",
        teams: "Arsenal vs Liverpool",
        score: "2 - 1",
        info: "Premier League · Second half",
        competition: "Premier League"
    },
    {
        sport: "kabaddi",
        teams: "Jaipur Pink Panthers vs Patna Pirates",
        score: "28 - 24",
        info: "Pro Kabaddi League · Second half",
        competition: "Pro Kabaddi League"
    },
    {
        sport: "basketball",
        teams: "Lakers vs Warriors",
        score: "78 - 72",
        info: "NBA · Third quarter",
        competition: "NBA"
    },
    {
        sport: "tennis",
        teams: "Sinner vs Alcaraz",
        score: "6 - 4, 3 - 2",
        info: "ATP Tour · Second set",
        competition: "ATP Tour"
    },
    {
        sport: "badminton",
        teams: "Axelsen vs Shi Yu Qi",
        score: "21 - 18, 15 - 12",
        info: "BWF Tour · Second game",
        competition: "BWF Tour"
    }
];

const matchGrid = document.getElementById("liveMatchGrid");
const liveCount = document.getElementById("liveCount");
const searchInput = document.getElementById("matchSearch");

let activeSport = "all";

function renderLiveMatches() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredMatches = liveMatches.filter(match => {

        const sportMatch =
            activeSport === "all" || match.sport === activeSport;

        const searchMatch =
            match.teams.toLowerCase().includes(searchText) ||
            match.sport.toLowerCase().includes(searchText) ||
            match.competition.toLowerCase().includes(searchText);

        return sportMatch && searchMatch;
    });

    liveCount.textContent = filteredMatches.length;

    if (filteredMatches.length === 0) {
        matchGrid.innerHTML = `
            <p class="no-matches">
                No matching matches found. Try another sport or search.
            </p>
        `;
        return;
    }

    
matchGrid.innerHTML = filteredMatches.map((match, index) => `
    <article class="live-card" data-match-index="${index}" style="cursor: pointer;">

        <div class="live-card-top">
            <span class="live-card-sport">
                ${match.sport.toUpperCase()}
            </span>

            <span class="live-card-status">● LIVE · DEMO</span>
        </div>

        <h3>${match.teams}</h3>

        <p class="live-card-score">${match.score}</p>

        <p class="live-card-info">${match.info}</p>

        <div class="live-card-bottom">
            ${match.competition}
        </div>

        <p class="card-view-details">VIEW MATCH DETAILS →</p>

    </article>
`).join("");

matchGrid.querySelectorAll(".live-card").forEach(card => {
    card.addEventListener("click", () => {
        const match = filteredMatches[Number(card.dataset.matchIndex)];

        const params = new URLSearchParams({
            sport: match.sport,
            teams: match.teams,
            score: match.score,
            info: match.info,
            status: "Live · Demo"
        });

        window.location.href = `match-details.html?${params.toString()}`;
    });
});
}


// SPORT FILTERS

document.querySelectorAll(".live-filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".live-filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeSport = button.dataset.sport;

        renderLiveMatches();
    });

});

// SEARCH

if (searchInput) {
    searchInput.addEventListener("input", renderLiveMatches);
}

// INITIAL DISPLAY

renderLiveMatches();


function openMatchDetails(match) {
    const params = new URLSearchParams({
        sport: match.sport,
        teams: match.teams,
        score: match.score,
        info: match.info,
        status: "Live · Demo"
    });

    window.location.href =
        `match-details.html?${params.toString()}`;
}
