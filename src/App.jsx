import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function Child() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div>
      <h2>Current Theme: {theme}</h2>

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Change Theme
      </button>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div>
        <h1>Context Example</h1>
        <p>
          this example covers createContext, Provider, useContext, useState,
          onClick, function, return
        </p>
        <Child />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
