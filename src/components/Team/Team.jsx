import React from "react";
import "./Team.css";

export default function Team({ name }) {
  return (
    <div className="team-box">
      <div className="team-icon"><i class="fa-solid fa-trophy"></i> </div>
      <div className="team-name">{name}</div>
    </div>
  );
}
