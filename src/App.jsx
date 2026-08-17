import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Timer example");
  const [seconds, setSeconds] = useState(0);

  const startTimeout = () => {
    setMessage("Wait 2 seconds...");

    setTimeout(() => {
      setMessage("setTimeout finished!");
    }, 2000);
  };

  const startInterval = () => {
    setMessage("Interval started");

    const intervalId = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    setTimeout(() => {
      clearInterval(intervalId);
      setMessage("setInterval stopped!");
    }, 5000);
  };

  const startClearTimeout = () => {
    setMessage("This timeout will be cancelled");

    const timeoutId = setTimeout(() => {
      setMessage("You should NOT see this message");
    }, 3000);

    setTimeout(() => {
      clearTimeout(timeoutId);
      setMessage("Timeout was cleared!");
    }, 1000);
  };

  return (
    <div>
      <h1>JavaScript Timers</h1>

      <h2>{message}</h2>

      <p>Interval seconds: {seconds}</p>

      <button onClick={startTimeout}>Start setTimeout</button>

      <button onClick={startInterval}>Start setInterval</button>

      <button onClick={startClearTimeout}>Clear Timeout</button>
    </div>
  );
}

export default App;
