import React, { useState, useEffect } from 'react';

export default function App() {
  const [light, setLight] = useState("green");
  const [time, setTime] = useState(120);
  const [start, setStart] = useState(false);

  useEffect(() => {
    let interval;
    if (start && time > 0) {
      interval = setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);
    }

    if (start && time === 0) {
      if (light === "green") {
        setLight("yellow");
        setTime(10);
      } else if (light === "yellow") {
        setLight("red");
        setTime(30);
      } else if (light === "red") {
        setLight("green");
        setTime(120);
      }
    }

    return () => clearInterval(interval);
  }, [start, time, light]);

  const handleClick = (color) => {
    setLight(color);
    if (color === "green") {
      setTime(120);
    } else if (color === "yellow") {
      setTime(10);
    } else if (color === "red") {
      setTime(30);
    }
  };

  return (
    <div className="flex justify-center mt-12">
      <div className="p-5 border border-gray-300 rounded-lg">
        <h2 className="text-center mb-5">Traffic Signal</h2>

        <div className="bg-gray-300 p-2 rounded-lg">
          {/* Red Light */}
          <div
            onClick={() => handleClick("red")}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              margin: "10px auto",
              background: light === "red" ? "red" : "gray",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}
          >
            {light === "red" ? <span style={{ color: "white" }}>{time}s</span> : null}
          </div>

          {/* Yellow Light */}
          <div
            onClick={() => handleClick("yellow")}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              margin: "10px auto",
              background: light === "yellow" ? "yellow" : "gray",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}
          >
            {light === "yellow" ? <span>{time}s</span> : null}
          </div>

          {/* Green Light */}
          <div
            onClick={() => handleClick("green")}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              margin: "10px auto",
              background: light === "green" ? "green" : "gray",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}
          >
            {light === "green" ? (
              <span style={{ color: "white" }}>
                {time > 60 ? Math.floor(time / 60) + "m " + (time % 60) + "s" : time + "s"}
              </span>
            ) : null}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <p>Now: {light}</p>
          <button
            onClick={() => setStart(!start)}
            style={{
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              color: "white",
              background: start ? "red" : "green",
              cursor: "pointer"
            }}
          >
            {start ? "Stop" : "Start"}
          </button>
        </div>
      </div>
    </div>
  );
}
