import "./TrainingCard.css";
import PropTypes from "prop-types";

const TrainingCard = ({ training }) => {
  return (
    
    <div className="training-card col-sm-12 col-md-12 col-lg-6">
      <div className="card-header ">
        <div>
          <h3 className="training-title">{training.title}</h3>
          <span className="training-team text-muted ps-1">{training.team}</span>
        </div>

        <div>
          <span className="training-sport">{training.sport}</span>
        </div>
      </div>

      <div className="card-content">
        <div className="container">
          <div className="row gx-2">

            <div className="training-detail">
              <i className="fa-regular fa-clock"></i>
              <span className="detail-value text-muted">{training.time}</span>
            </div>

            <div className="training-detail">
              <i className="fa-regular fa-user"></i>
              <span className="detail-value text-muted">{training.coach}</span>
            </div>

            <div className="training-detail">
              <i className="fa-solid fa-location-dot"></i>
              <span className="detail-value text-muted">{training.location}</span>
            </div>
            
          </div>
          <button className="view-details-btn">View Details</button>
        </div>
      </div>
    </div>
  );
};

TrainingCard.propTypes = {
  training: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    team: PropTypes.string.isRequired,
    time: PropTypes.string.isRequired,
    coach: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    sport: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
  }).isRequired,
};

export default TrainingCard;
