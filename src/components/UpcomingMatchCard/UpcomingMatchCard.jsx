import React from "react";
import "./UpcomingMatchCard.css";
import Team from "../Team/Team.jsx";
import MatchInfo from "../MatchInfo/MatchInfo.jsx";

export default function UpcomingMatchCard({match}) {
  const {sport, teamA, teamB, date, time, location } = match;
  return (
    <div className="up-card">

      <div className="up-card-header">
        <div className="sport-type">{sport}</div>
        <div className="tag-scheduled">SCHEDULED</div>
      </div>

      <div className="teams-row">
        <Team name={teamA} />
        <div className="vs">VS</div>
        <Team name={teamB} />
      </div>

      <MatchInfo 
        date={date}
        time={time}
        location={location}
      />

      <button className="details-btn">View Details</button>
    </div>
  );
}
