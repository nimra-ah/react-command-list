import { memo, useCallback, useMemo, useState } from "react";

const Child = memo(function Child({ onClick }) {
  console.log("Child rendered");

  return <button onClick={onClick}>Child Button</button>;
});

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const expensiveCalculation = useMemo(() => {
    console.log("Calculating...");

    let total = 0;

    for (let i = 0; i < 1000000; i++) {
      total += i;
    }

    return total + count;
  }, [count]);

  const handleChildClick = useCallback(() => {
    alert("Child button clicked!");
  }, []);

  return (
    <div>
      <h1>useMemo & useCallback Example</h1>

      <p>Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increase Count</button>

      <p>Calculated Value: {expensiveCalculation}</p>

      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Type your name"
      />

      <p>Hello, {name}</p>

      <Child onClick={handleChildClick} />
    </div>
  );
}

export default App;
