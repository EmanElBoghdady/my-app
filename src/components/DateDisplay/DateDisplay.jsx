import React from 'react';
import './DateDisplay.css';
import PropTypes from 'prop-types';

const DateDisplay = ({ date }) => {
  return (
    <div className="date-display">
      <h2>All Sports</h2>
      <p className="date">{date}</p>
    </div>
  );
};

DateDisplay.propTypes = {
  date: PropTypes.string.isRequired,
};

export default DateDisplay;