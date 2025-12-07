import './SportTabs.css';
import PropTypes from 'prop-types';

const SportTabs = ({ sports, selectedSport, onSelectSport }) => {
  return (
    <div className="sport-tabs">
      
      {sports.map((sport) => (
        <button
          key={sport}
          className={`sport-tab ${sport === selectedSport ? 'active' : ''}`}
          onClick={() => onSelectSport(sport)}
        >
          {sport}
        </button>
      ))}


    </div>
  );
};

SportTabs.propTypes = {
  sports: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedSport: PropTypes.string.isRequired,
  onSelectSport: PropTypes.func.isRequired,
};

export default SportTabs;

