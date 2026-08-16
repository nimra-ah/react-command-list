import { useState } from "react";

function App() {
  const [age, setAge] = useState(20);
  const [role, setRole] = useState("user");

  let ageMessage;

  if (age >= 18) {
    ageMessage = "You are an adult.";
  } else {
    ageMessage = "You are a minor.";
  }

  let roleMessage;

  switch (role) {
    case "admin":
      roleMessage = "You have full access.";
      break;

    case "user":
      roleMessage = "You have normal access.";
      break;

    default:
      roleMessage = "Unknown role.";
  }

  return (
    <div>
      <h1>Conditions Example</h1>

      <h2>{ageMessage}</h2>

      <h2>{roleMessage}</h2>

      <button onClick={() => setAge(age + 1)}>Increase Age</button>

      <button onClick={() => setRole("admin")}>Become Admin</button>
    </div>
  );
}

export default App;
