import React, { useState } from 'react';
import './MatchesPage.css';
import MatchStats from './components/MatchStats/MatchStats';
import MatchFilters from './components/MatchFilters/MatchFilters';
import MatchCard from './components/MatchCard/MatchCard';

const MatchesPage = () => {
  const [selectedSport, setSelectedSport] = useState('All Sports');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // إحصائيات المباريات
  const matchStats = {
    total: 4,
    live: 1,
    scheduled: 1,
    completed: 2
  };

  // بيانات المباريات
  const matches = [
    {
      id: 1,
      title: 'Upcoming Match',
      sport: 'Football',
      team1: 'Blue Stars FC',
      team2: 'Red Lions FC',
      date: 'Sunday, November 2, 2025',
      time: '19:00',
      location: 'Central Stadium',
      status: 'upcoming',
      type: 'upcoming'
    },
    {
      id: 2,
      title: 'Live Match',
      sport: '3xnetball',
      team1: 'Blue Stars BB',
      team2: 'Thunder City',
      date: 'Friday, October 31, 2025',
      time: '20:30',
      location: 'Arena Complex',
      status: 'live',
      type: 'live'
    },
    {
      id: 3,
      title: 'Recent Result',
      sport: 'Handball',
      team1: 'Blue Stars HB',
      team2: 'Vikings HC',
      score1: 32,
      score2: 28,
      date: 'Tuesday, October 28, 2025',
      time: '18:00',
      location: 'Sports Hall A',
      status: 'completed',
      type: 'result'
    },
    {
      id: 4,
      title: 'Completed Match',
      sport: 'Football',
      team1: 'Blue Stars FC',
      team2: 'Eagles United',
      date: 'Saturday, October 25, 2025',
      time: '16:00',
      location: 'Central Stadium',
      status: 'completed',
      type: 'completed'
    }
  ];

  // تصفية المباريات
  const filteredMatches = matches.filter(match => {
    const sportMatch = selectedSport === 'All Sports' || match.sport.includes(selectedSport);
    const statusMatch = selectedStatus === 'all' || match.status === selectedStatus;
    return sportMatch && statusMatch;
  });

  const handleAddMatch = () => {
    alert('Create new match functionality will be implemented here!');
  };

  return (
    <div className="matches-page">
      {/* Header */}
      <header className="matches-header">
        <div className="header-content">
          <h1 className="page-title">Matches</h1>
          <p className="page-subtitle">View and manage all matches</p>
        </div>
      </header>

      <div className="matches-content">
        {/* Left Column - Stats */}
        <div className="left-column">
          <MatchStats stats={matchStats} />
          
          {/* Add Match Button */}
          <div className="add-match-section">
            <button className="add-match-btn" onClick={handleAddMatch}>
              <span className="btn-icon">+</span>
              <div className="btn-content">
                <span className="btn-title">Scratched Match</span>
                <span className="btn-subtitle">Create with Flynn Moke</span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Column - Matches List */}
        <div className="right-column">
          {/* Filters */}
          <MatchFilters
            selectedSport={selectedSport}
            setSelectedSport={setSelectedSport}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
          />

          {/* Matches List */}
          <div className="matches-list">
            {filteredMatches.length > 0 ? (
              filteredMatches.map(match => (
                <MatchCard key={match.id} match={match} />
              ))
            ) : (
              <div className="no-matches">
                <div className="no-matches-icon">🏆</div>
                <h3>No Matches Found</h3>
                <p>No matches available for the selected filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchesPage;