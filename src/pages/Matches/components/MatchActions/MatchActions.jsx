import React from 'react';
import './MatchActions.css';

const MatchActions = ({ matchStatus, matchType }) => {
  const getButtonConfig = () => {
    if (matchStatus === 'live') {
      return {
        text: 'Watch Live',
        className: 'watch-btn',
        icon: '▶️'
      };
    } else if (matchStatus === 'upcoming') {
      return {
        text: 'View Details',
        className: 'details-btn',
        icon: '👁️'
      };
    } else if (matchStatus === 'completed') {
      if (matchType === 'result') {
        return {
          text: 'View Report',
          className: 'report-btn',
          icon: '📋'
        };
      }
      return {
        text: 'View Report',
        className: 'report-btn',
        icon: '📋'
      };
    }
    return {
      text: 'View Details',
      className: 'details-btn',
      icon: '👁️'
    };
  };

  const buttonConfig = getButtonConfig();

  return (
    <button className={`match-action-btn ${buttonConfig.className}`}>
      <span className="btn-icon">{buttonConfig.icon}</span>
      {buttonConfig.text}
    </button>
  );
};

export default MatchActions;