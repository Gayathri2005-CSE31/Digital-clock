import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return (
    <div className="wrapper">
      <h1 className="title">Digital Clock</h1>
      <p className="subtitle">Live Time Display</p>

      <div className="container">
        <div className="clock">
          {formattedHours}:{minutes}:{seconds}
          <span className="ampm"> {ampm}</span>
        </div>
      </div>
    </div>
  );
}

export default App;