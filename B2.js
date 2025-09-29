import React, { useState, useEffect } from "react";

function TrafficLight() {
  const colors = ["red", "green", "yellow"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const changeLight = () => {
    setIndex((prev) => (prev + 1) % 3);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>2 Đèn giao thông</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column", 
          alignItems: "center",    
          gap: "10px",
          margin: "20px auto"
        }}
      >
        {colors.map((color, i) => (
          <div
            key={color}
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              backgroundColor: i === index ? color : "gray",
            }}
          ></div>
        ))}
      </div>
      <button onClick={changeLight}>Chuyển đèn</button>
    </div>
  );
}

export default TrafficLight;
