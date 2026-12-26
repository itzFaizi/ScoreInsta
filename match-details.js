
console.log("SCOREINSTA MATCH DETAILS JS LOADED");

// SCOREINSTA - MATCH DETAILS FUNCTIONALITY

const params = new URLSearchParams(window.location.search);

// Read match information
const match = {
    sport: params.get("sport") || "cricket",
    teams: params.get("teams") || "India vs Australia",
    score: params.get("score") || "156/3 - 120/6",
    info: params.get("info") || "International Cricket · 3rd ODI",
    date: params.get("date") || "28 Dec 2026",
    status: params.get("status") || "Live · Demo",
    venue: params.get("venue") || "Venue information unavailable"
};

// Separate team names
const teams = match.teams.split(/\s+vs\s+/i);

const team1 = teams[0] || "Team 1";
const team2 = teams[1] || "Team 2";

// Sport information
const sportNames = {
    cricket: "Cricket",
    football: "Football",
    kabaddi: "Kabaddi",
    basketball: "Basketball",
    tennis: "Tennis",
    badminton: "Badminton"
};

const sportEmojis = {
    cricket: "🏏",
    football: "⚽",
    kabaddi: "🤼",
    basketball: "🏀",
    tennis: "🎾",
    badminton: "🏸"
};

const sport = match.sport.toLowerCase();
const sportName = sportNames[sport] || "Sports";
const sportEmoji = sportEmojis[sport] || "🏆";

// Tournament information
const tournament = match.info.split("·")[0].trim();

// Format scores correctly
function getTeamScores() {

    if (match.score.toLowerCase() === "match scheduled") {
        return ["TBD", "TBD"];
    }

    // Tennis and badminton scores are displayed together
    if (sport === "tennis" || sport === "badminton") {
        return [match.score, "—"];
    }

    // Other sports use two separate scores
    const scoreParts = match.score.split(/\s+-\s+|\s+vs\s+/i);

    if (scoreParts.length >= 2) {
        return [scoreParts[0], scoreParts[1]];
    }

    return [match.score, "TBD"];
}

const scores = getTeamScores();

// Update HTML elements safely
function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

// Browser title
document.title = `${team1} vs ${team2} | ScoreInsta`;

// Match heading
setText("detailSport", `${sportEmoji} ${sportName.toUpperCase()}`);
setText("detailTournament", tournament);
setText("detailTitle", `${team1} vs ${team2}`);
setText("detailSubtitle", `${sportName} match information and score summary`);

// Team information
setText("team1Name", team1);
setText("team2Name", team2);

setText("team1Short", team1.substring(0, 3).toUpperCase());
setText("team2Short", team2.substring(0, 3).toUpperCase());

setText("team1Score", scores[0]);
setText("team2Score", scores[1]);

// Sport icons
setText("team1Flag", sportEmoji);
setText("team2Flag", sportEmoji);

// Match details
setText("detailDate", match.date);
setText("detailVenue", match.venue);
setText("detailStatus", match.status);

// Information panel
setText("infoSport", sportName);
setText("infoTournament", tournament);
setText("infoDate", match.date);
setText("infoVenue", match.venue);
setText("infoStatus", match.status);

// Match description
let description = "";

if (match.status.toLowerCase().includes("upcoming")) {
    description = `${team1} are scheduled to face ${team2} in this ${sportName} match on ${match.date}. ${match.info}. This is illustrative sample fixture information.`;
} else if (match.status.toLowerCase().includes("completed")) {
    description = `${team1} faced ${team2} in this ${sportName} match. ${match.info}. The displayed result is illustrative sample data.`;
} else {
    description = `${team1} vs ${team2} is displayed as a demo ${sportName} match. ${match.info}. The displayed scores are illustrative sample data, not verified live results.`;
}

setText("detailDescription", description);

// Demo status label
setText("detailDemoStatus", "● DEMO MATCH");
