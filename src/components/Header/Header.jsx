import AddTrainingButton from "../AddTrainingButton/AddTrainingButton";
import "./Header.css";

const Header = () => {
  const handleAddTraining = () => {
    alert("Add Training functionality will be implemented here!");
  };
  return (
    <>
      <div className="main-header ">
        <div className="container">
          <div className="row">
            <div className="header col-sm-12 col-md-8">
              <h3>Training Schedule</h3>
              <p className="subtitle">Manage training sessions and plans</p>
            </div>

            <AddTrainingButton 
              // className="col-sm-12 col-md-4 "
              onClick={handleAddTraining}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
