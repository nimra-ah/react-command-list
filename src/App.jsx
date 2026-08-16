import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Try the events below");
  const [input, setInput] = useState("");
  const [dropped, setDropped] = useState(false);

  const handleInput = (event) => {
    setInput(event.target.value);
    setMessage("onInput fired");
  };

  const handleKeyPress = (event) => {
    setMessage(`onKeyPress: ${event.key}`);
  };

  const handleMouseOver = () => {
    setMessage("Mouse over the box");
  };

  const handleMouseOut = () => {
    setMessage("Mouse out of the box");
  };

  const handleScroll = () => {
    setMessage("Scroll event fired");
  };

  const handleDrag = () => {
    setMessage("Dragging...");
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDropped(true);
    setMessage("Item dropped!");
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleCopy = () => {
    setMessage("Text copied!");
  };

  const handlePaste = () => {
    setMessage("Text pasted!");
  };

  return (
    <div>
      <h1>More React Events</h1>

      <h2>{message}</h2>

      <input
        value={input}
        onInput={handleInput}
        onKeyPress={handleKeyPress}
        onCopy={handleCopy}
        onPaste={handlePaste}
        placeholder="Type, copy or paste..."
      />

      <div
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
        style={{
          marginTop: "20px",
          padding: "30px",
          border: "2px solid black",
        }}
      >
        Move your mouse over this box
      </div>

      <div
        onScroll={handleScroll}
        style={{
          marginTop: "20px",
          height: "100px",
          width: "250px",
          overflowY: "scroll",
          border: "2px solid black",
        }}
      >
        <div style={{ height: "400px" }}>Scroll inside this box</div>
      </div>

      <div
        draggable
        onDrag={handleDrag}
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "2px solid black",
          width: "150px",
        }}
      >
        Drag Me
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        style={{
          marginTop: "20px",
          padding: "40px",
          border: "2px dashed black",
        }}
      >
        Drop Here
        {dropped && <p>Dropped successfully!</p>}
      </div>
    </div>
  );
}

export default App;
