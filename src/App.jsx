import { useEffect, useRef, useState } from "react";

function App() {
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Component rendered");
  }, []);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const scrollToBottom = () => {
    bottomRef.current.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div>
      <h1>useRef & useEffect Example</h1>

      <input
        ref={inputRef}
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <button onClick={handleFocus}>Focus Input</button>

      <p>Hello, {name}</p>

      <div style={{ height: "500px" }}>
        <p>Scroll down to see the button.</p>
      </div>

      <button onClick={scrollToBottom}>Scroll to Bottom</button>

      <div ref={bottomRef}>
        <h2>You reached the bottom!</h2>
      </div>
    </div>
  );
}

export default App;
