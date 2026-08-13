function UserCard({ name, age, children }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      {children}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Props & Children Example</h1>
      <p>
        This one example covers:props,passing props,receiving
        props,children,function components,return,JSX,export default
      </p>

      <UserCard name="Ali" age={20}>
        <p>This content was passed using children.</p>
      </UserCard>
    </div>
  );
}

export default App;
