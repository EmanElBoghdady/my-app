import TrainingCard from "../TrainingCard/TrainingCard";
import "./TrainingList.css";
import PropTypes from "prop-types";

const TrainingList = ({ trainings }) => {
  if (trainings.length === 0) {
    return (
      <div className="training-list empty">
        <p className="no-trainings">
          No trainings found for the selected filters.
        </p>
      </div>
    );
  }

  return (
    <div className="training-list">
      <div className="container">
        <div className="row gx-5 gy-3">
          {trainings.map((training) => (
            <TrainingCard key={training.id} training={training} />
          ))}
        </div>
      </div>
    </div>
  );
};

TrainingList.propTypes = {
  trainings: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      title: PropTypes.string.isRequired,
      team: PropTypes.string.isRequired,
      time: PropTypes.string.isRequired,
      coach: PropTypes.string.isRequired,
      location: PropTypes.string.isRequired,
      sport: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default TrainingList;
