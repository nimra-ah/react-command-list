import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Interact with the box");

  const handleKeyDown = (event) => {
    setMessage(`Key Down: ${event.key}`);
  };

  const handleKeyUp = (event) => {
    setMessage(`Key Up: ${event.key}`);
  };

  const handleMouseEnter = () => {
    setMessage("Mouse entered the box");
  };

  const handleMouseLeave = () => {
    setMessage("Mouse left the box");
  };

  const handleDoubleClick = () => {
    setMessage("Double clicked!");
  };

  const handleFocus = () => {
    setMessage("Input focused");
  };

  const handleBlur = () => {
    setMessage("Input lost focus");
  };

  return (
    <div>
      <h1>React Events Example</h1>

      <h2>{message}</h2>

      <input
        placeholder="Press a key..."
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />

      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onDoubleClick={handleDoubleClick}
        style={{
          padding: "30px",
          marginTop: "20px",
          border: "2px solid black",
          width: "250px",
        }}
      >
        Move mouse here
        <br />
        Double click me
      </div>
    </div>
  );
}

export default App;
