import React from 'react';
import './TrainingTypeFilter.css';
import PropTypes from 'prop-types';

const TrainingTypeFilter = ({ types, selectedType, onSelectType }) => {
  return (
    <div className="training-type-filter">
      {types.map((type) => (
        <button
          key={type}
          className={`type-btn ${type === selectedType ? 'active' : ''}`}
          onClick={() => onSelectType(type)}
        >
          {type}
        </button>
      ))}
    </div>
  );
};

TrainingTypeFilter.propTypes = {
  types: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedType: PropTypes.string.isRequired,
  onSelectType: PropTypes.func.isRequired,
};

export default TrainingTypeFilter;