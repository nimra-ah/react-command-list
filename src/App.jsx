import { forwardRef, useRef } from "react";

const CustomInput = forwardRef((props, ref) => {
  return <input ref={ref} placeholder="Type something..." />;
});

function App() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <h1>forwardRef Example</h1>

      <CustomInput ref={inputRef} />

      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}

export default App;
