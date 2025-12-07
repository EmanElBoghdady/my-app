import './AddTrainingButton.css';
import PropTypes from 'prop-types';
const AddTrainingButton = ({ onClick }) => {
  return (
    <button className="add-training-btn" onClick={onClick}>
      <span className="plus-icon">+</span>
      Add Training
    </button>
  );
};

AddTrainingButton.defaultProps = {
  onClick: () => {},
};

AddTrainingButton.propTypes = {
  onClick: PropTypes.func,
};

export default AddTrainingButton;