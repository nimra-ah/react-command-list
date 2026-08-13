import { useState, memo } from "react";

const Child = memo(function Child({ name }) {
  console.log("Child rendered");

  return <h2>Hello, {name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Memo Example</h1>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increase Count</button>

      <Child name="Ali" />
    </div>
  );
}

export default App;
