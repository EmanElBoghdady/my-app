import "./MatchesPage.css";
import StatCard from "../../components/StatCard/StatCard.jsx";
import Tab from "../../components/Tab/Tab.jsx";
import LiveMatchCard from "../../components/LiveMatchCard/LiveMatchCard.jsx";
import UpcomingMatchCard from "../../components/UpcomingMatchCard/UpcomingMatchCard.jsx";
import RecentResultCard from "../../components/RecentResultCard/RecentResultCard.jsx";
import { useState } from "react";

export default function MatchesPage() {
  const matches = [
    {
      id: 1,
      type: "live",
      sport: "football",
      teamA: "Blue Stars FC",
      teamB: "Thunder City FC",
      scoreA: 2,
      scoreB: 1,
      date: "Friday, October 31, 2025",
      time: "20:30",
      location: "Arena Complex",
    },
    {
      id: 2,
      type: "upcoming",
      sport: "basketball",
      teamA: "Blue Stars BB",
      teamB: "Red Lions BB",
      date: "Sunday, November 2, 2025",
      time: "19:00",
      location: "Central Stadium",
    },
    {
      id: 3,
      type: "result",
      sport: "football",
      teamA: "Blue Stars FC",
      teamB: "Eagles United",
      scoreA: 3,
      scoreB: 1,
      date: "Tuesday, October 28, 2025",
      time: "18:00",
      location: "Sports Hall A",
    },
    {
      id: 4,
      type: "result",
      sport: "basketball",
      teamA: "Vikings HC",
      teamB: "Warriors HC",
      scoreA: 92,
      scoreB: 88,
      date: "Monday, October 27, 2025",
      time: "17:00",
      location: "Court B",
    },
  ];

  const [activeSport, setActiveSport] = useState("all");

  const filteredMatches =
    activeSport === "all"
      ? matches
      : matches.filter((m) => m.sport === activeSport);

  return (
    <div className="matches-container">
      <header className="matches-header">
        <h1>Matches</h1>
        <button className="schedule-btn">+ Schedule Match</button>
      </header>

      <div className="stats-grid">
        <StatCard label="Total Matches" value={matches.length} />
        <StatCard
          label="Live Now"
          value={matches.filter((m) => m.type === "live").length}
        />
        <StatCard
          label="Scheduled"
          value={matches.filter((m) => m.type === "upcoming").length}
        />
        <StatCard
          label="Completed"
          value={matches.filter((m) => m.type === "result").length}
        />
      </div>

      <div className="tabs-row">
        <div onClick={() => setActiveSport("all")}>
          {" "}
          <Tab label="All Sports" active={activeSport === "all"} />{" "}
        </div>
        <div onClick={() => setActiveSport("football")}>
          {" "}
          <Tab label="Football" active={activeSport === "football"} />{" "}
        </div>
        <div onClick={() => setActiveSport("basketball")}>
          {" "}
          <Tab label="Basketball" active={activeSport === "basketball"} />{" "}
        </div>
        <div onClick={() => setActiveSport("handball")}>
          {" "}
          <Tab label="Handball" active={activeSport === "handball"} />{" "}
        </div>
      </div>

      <section className="section-block">
        <h2 className="section-title">Live Matches</h2>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-4">
              {filteredMatches
                .filter((m) => m.type === "live")
                .map((m) => (
                  <LiveMatchCard key={m.id} match={m} />
                ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title">Upcoming Matches</h2>
        <div className="container">
          <div className="row">
            <div className="col-sm-12 col-md-4">
                {filteredMatches
                  .filter((m) => m.type === "upcoming")
                  .map((m) => (
                    <UpcomingMatchCard key={m.id} match={m} />
                  ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title">Recent Results</h2>
        <div className="results-grid">
                {filteredMatches
                  .filter((m) => m.type === "result")
                  .map((m) => (
                    <RecentResultCard key={m.id} match={m} />
                  ))}
        </div>
      </section>
    </div>
  );
}
