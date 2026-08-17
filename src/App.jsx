import { useState } from "react";

function App() {
  const [name, setName] = useState("Ali");

  const user = {
    name: name,
    age: 20,
    role: "Student",
  };

  // Convert JavaScript object to JSON string
  const jsonString = JSON.stringify(user);

  // Convert JSON string back to JavaScript object
  const parsedUser = JSON.parse(jsonString);

  return (
    <div className="container">
      <h1 style={{ marginBottom: "20px" }}>JSX & JSON Example</h1>

      <label htmlFor="name">Enter your name:</label>

      <input
        id="name"
        className="name-input"
        value={name}
        onChange={(event) => setName(event.target.value)}
        style={{
          padding: "8px",
          marginLeft: "10px",
        }}
      />

      <h2>User Information</h2>

      <p>Name: {parsedUser.name}</p>
      <p>Age: {parsedUser.age}</p>
      <p>Role: {parsedUser.role}</p>

      <h3>JSON.stringify()</h3>

      <pre>{jsonString}</pre>
    </div>
  );
}

export default App;
