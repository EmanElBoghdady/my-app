import React from 'react';
import './MatchFilters.css';

const MatchFilters = ({ selectedSport, setSelectedSport, selectedStatus, setSelectedStatus }) => {
  const sports = ['All Sports', 'Football', 'Basketball', 'Handball', '3xnetball'];
  const statuses = ['All', 'Live', 'Upcoming', 'Completed'];

  return (
    <div className="match-filters">
      {/* Sport Filters */}
      <div className="filter-group">
        <h3 className="filter-title">Filter by Sport</h3>
        <div className="sport-filters">
          {sports.map(sport => (
            <button
              key={sport}
              className={`sport-filter-btn ${selectedSport === sport ? 'active' : ''}`}
              onClick={() => setSelectedSport(sport)}
            >
              {sport}
            </button>
          ))}
        </div>
      </div>
      
      {/* Status Filters */}
      <div className="filter-group">
        <h3 className="filter-title">Filter by Status</h3>
        <div className="status-filters">
          {statuses.map(status => (
            <button
              key={status}
              className={`status-filter-btn ${selectedStatus === status.toLowerCase() ? 'active' : ''}`}
              onClick={() => setSelectedStatus(status.toLowerCase())}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MatchFilters;