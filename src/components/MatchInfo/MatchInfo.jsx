import React from "react";
import "./MatchInfo.css";

export default function MatchInfo({ date, time, location }) {
  return (
    <div className="match-info">
      <div className="match-info-row">
        <i class="fa-regular fa-calendar"></i> {date}
      </div>
      <div className="match-info-row">
        <i class="fa-regular fa-alarm-clock"></i> {time}
      </div>
      <div className="match-info-row">
        <i class="fa-solid fa-location-dot"></i> {location}
      </div>
    </div>
  );
}
