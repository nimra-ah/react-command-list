import { hydrateRoot } from "react-dom/client";

function App() {
  return <h1>Hello from hydrated React!</h1>;
}

const container = document.getElementById("root");

hydrateRoot(container, <App />);
