import React from 'react';
import './MatchStats.css';

const MatchStats = ({ stats }) => {
  return (
    <div className="match-stats">
      <h2 className="stats-title">Total Matches</h2>
      
      <div className="stats-number">
        <span className="number-value">{stats.total}</span>
      </div>
      
      <div className="stats-grid">
        <div className="stat-item live">
          <div className="stat-header">
            <span className="stat-icon live-icon">●</span>
            <span className="stat-label">Live Now</span>
          </div>
          <span className="stat-value">{stats.live}</span>
        </div>
        
        <div className="stat-item scheduled">
          <div className="stat-header">
            <span className="stat-icon scheduled-icon">⏰</span>
            <span className="stat-label">Scheduled</span>
          </div>
          <span className="stat-value">{stats.scheduled}</span>
        </div>
        
        <div className="stat-item completed">
          <div className="stat-header">
            <span className="stat-icon completed-icon">✓</span>
            <span className="stat-label">Completed</span>
          </div>
          <span className="stat-value">{stats.completed}</span>
        </div>
      </div>
    </div>
  );
};

export default MatchStats;