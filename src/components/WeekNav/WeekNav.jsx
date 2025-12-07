import React, { useState } from 'react';
import './WeekNav.css';

const WeekNav = ({ trainingStats }) => {
  
  const stats = {
    totalTrainings: trainingStats?.total || 0,
    tacticalCount: trainingStats?.Tactical || 0,
    fitnessCount: trainingStats?.Fitness || 0,
    technicalCount: trainingStats?.Technical || 0
  };

  return (
    <div className="week-nav">
      


      
      <div className="stats-row">
        <div className="stat-item">
          <div>
            <h4 className='stat-label'>This week</h4>
            <span className="stat-number">{stats.totalTrainings}</span>
          </div>

          <i className="fa-solid fa-dumbbell"></i>
          
        </div>
        <div className="stat-item">
          <div>
            <h4 className="stat-label">Tactical Training</h4>
            <span className="stat-number">{stats.tacticalCount}</span>
          </div>

        </div>
        <div className="stat-item">
          <div>
            <h1 className="stat-label">Fitness Session</h1>
            <span className="stat-number">{stats.fitnessCount}</span>
          </div>

        </div>
        <div className="stat-item">
          <div>
            <h1 className="stat-label">Technical</h1>
            <span className="stat-number">{stats.technicalCount}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WeekNav;