import React, { useState } from "react";

const ToggleButton = () => {
  const [isOn, setIsOn] = useState(false); // Initial state: OFF

  const handleToggle = () => {
    setIsOn(prevState => !prevState); // Toggle between true/false
  };

  return (
    <button
      onClick={handleToggle}
      style={{
        padding: "10px 20px",
        fontSize: "16px",
        backgroundColor: isOn ? "green" : "red",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      {isOn ? "ON" : "OFF"}
    </button>
  );
};

export default ToggleButton;
