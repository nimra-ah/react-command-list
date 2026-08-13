import { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1>Conditional Rendering Example</h1>

      <p>
        This covers, if/else concept through conditional rendering ,ternary
        operator ? :, logical AND && , useState,onClick,function,return
      </p>

      {isLoggedIn ? <h2>Welcome back!</h2> : <h2>Please log in.</h2>}

      {isLoggedIn && <p>You can access your dashboard.</p>}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default App;
