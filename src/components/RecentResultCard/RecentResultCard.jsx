import "./RecentResultCard.css";
import Team from "../Team/Team.jsx";
import MatchInfo from "../MatchInfo/MatchInfo.jsx";

export default function RecentResultCard({match}) {
  const { sport, teamA, teamB, scoreA, scoreB, date, time, location } = match;
  return (
    <div className="res-card">
        
    <div className="res-card-header">
                <div className="sport-type">{sport}</div>
                  <div className="tag-completed">COMPLETED</div>
                  </div>

                  <div className="teams-row">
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

      <button className="report-btn">View Report</button>
    </div>
  );
}
