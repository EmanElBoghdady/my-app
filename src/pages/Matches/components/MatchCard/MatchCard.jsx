import React from 'react';
import './MatchCard.css';
import LiveMatchBadge from '../LiveMatchBadge/LiveMatchBadge';
import MatchActions from '../MatchActions/MatchActions';

const MatchCard = ({ match }) => {
  const getSportIcon = (sport) => {
    switch(sport) {
      case 'Football': return '⚽';
      case 'Handball': return '🤾‍♂️';
      case '3xnetball': return '🏐';
      case 'Basketball': return '🏀';
      default: return '🏆';
    }
  };

  return (
    <div className={`match-card ${match.status}`}>
      {/* Header */}
      <div className="match-header">
        <div className="match-title">
          {match.status === 'completed' && match.type === 'result' ? (
            <h3 className="title-text">Recent Results</h3>
          ) : match.status === 'live' ? (
            <h3 className="title-text">Live Matches</h3>
          ) : (
            <h3 className="title-text">Upcoming Matches</h3>
          )}
        </div>
        
        {match.status === 'live' && <LiveMatchBadge />}
      </div>

      {/* Sport Badge */}
      <div className="sport-badge">
        <span className="sport-icon">{getSportIcon(match.sport)}</span>
        <span className="sport-name">({match.sport})</span>
      </div>

      {/* Teams */}
      <div className="teams-section">
        <div className="team team1">
          <div className="team-name">{match.team1}</div>
          {match.score1 !== undefined && (
            <div className="team-score">{match.score1}</div>
          )}
        </div>
        
        <div className="vs-section">
          <span className="vs-text">VS</span>
        </div>
        
        <div className="team team2">
          <div className="team-name">{match.team2}</div>
          {match.score2 !== undefined && (
            <div className="team-score">{match.score2}</div>
          )}
        </div>
      </div>

      {/* Match Status for completed */}
      {match.status === 'completed' && match.type === 'result' && (
        <div className="match-status completed-status">
          <span className="status-text">COMPLETED</span>
        </div>
      )}

      {/* Match Details */}
      <div className="match-details">
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <span className="detail-text">{match.date}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-icon">🕒</span>
          <span className="detail-text">{match.time}</span>
        </div>
        
        <div className="detail-item">
          <span className="detail-icon">📍</span>
          <span className="detail-text">{match.location}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="card-divider"></div>

      {/* Action Button */}
      <div className="match-actions">
        <MatchActions matchStatus={match.status} matchType={match.type} />
      </div>
    </div>
  );
};

export default MatchCard;