import { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [advice, setAdvice] = useState(null);
  const fetchAdvice = () => {
    fetch("https://api.adviceslip.com/advice")
      .then((res) => {
        return res.json();
      })
      .then((data) => setAdvice(data.slip.advice))
      .catch((error) => console.error(error));
  };
  useEffect(() => {
    fetchAdvice();
  }, []);
  return (
    <div className="app">
      <div className="card">
        <p className="advice">{advice}</p>
        <button onClick={fetchAdvice}>
          <span>GIVE ME ADVICE!</span>
        </button>
      </div>
    </div>
  );
};

export default App;
