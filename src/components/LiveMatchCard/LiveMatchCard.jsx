import "./LiveMatchCard.css";
import Team from "../Team/Team.jsx";
import MatchInfo from "../MatchInfo/MatchInfo.jsx";

export default function LiveMatchCard({ match }) {  // Destructure the prop
  // Extract data from the match prop
  const { 
    sport,
    teamA,
      teamB,
      scoreA,
      scoreB,
      date,
      time,
      location,
  } = match;

  return (
    <div className="live-card">

      <div className="live-card-header">
        <div className="sport-type">{sport}</div>
        <div className="live-tag"> <span>🔴</span> LIVE</div>
      </div>


      <div className="teams">
        <div className="frist-team">
          <Team name={teamA} />
          <div className="score">{scoreA}</div>
        </div>

        <div className="vs">VS</div>

        <div className="second-team">
          <Team name={teamB} />
          <div className="score">{scoreB}</div>
        </div>
      </div>

      <MatchInfo 
        date={date}
        time={time}
        location={location}
      />

      <button className="watch-btn">Watch Live</button>
    </div>
  );
}