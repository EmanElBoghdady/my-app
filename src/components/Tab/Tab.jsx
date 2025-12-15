import React from "react";
import "./Tab.css";

export default function Tab({ label, active }) {
  return (
    <div className={`tab ${active ? "active" : ""}`}>
      {label}
    </div>
  );
}
