import { Component, useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };

    case "decrement":
      return { count: state.count - 1 };

    default:
      return state;
  }
}

function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, {
    count: 0,
  });

  return (
    <div>
      <h2>useReducer Counter</h2>

      <p>Count: {state.count}</p>

      <button onClick={() => dispatch({ type: "increment" })}>+</button>

      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
    </div>
  );
}

class ClassCounter extends Component {
  state = {
    count: 0,
  };

  increase = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <h2>setState Counter</h2>

        <p>Count: {this.state.count}</p>

        <button onClick={this.increase}>Increase</button>
      </div>
    );
  }
}

function App() {
  return (
    <div>
      <h1>Reducer & State Example</h1>

      <ReducerCounter />

      <hr />

      <ClassCounter />
    </div>
  );
}

export default App;
