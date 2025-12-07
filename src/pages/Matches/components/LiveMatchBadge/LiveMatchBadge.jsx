import React from 'react';
import './LiveMatchBadge.css';

const LiveMatchBadge = () => {
  return (
    <div className="live-badge">
      <span className="live-dot"></span>
      <span className="live-text">Live Now</span>
    </div>
  );
};

export default LiveMatchBadge;