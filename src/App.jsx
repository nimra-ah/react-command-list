import React from "react";

function App() {
  const heading = React.createElement("h1", null, "createElement Example");

  const paragraph = React.createElement(
    "p",
    null,
    "This element was created without JSX.",
  );

  return React.createElement("div", null, heading, paragraph);
}

export default App;
