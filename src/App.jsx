import { createContext } from "react";

const UserContext = createContext();

function UserProfile() {
  return (
    <UserContext.Consumer>
      {(user) => (
        <div>
          <h2>User Profile</h2>
          <p>Name: {user.name}</p>
          <p>Role: {user.role}</p>
        </div>
      )}
    </UserContext.Consumer>
  );
}

function App() {
  const user = {
    name: "Ali",
    role: "Software Engineer",
  };

  return (
    <UserContext.Provider value={user}>
      <div>
        <h1>Context Consumer Example</h1>

        <UserProfile />
      </div>
    </UserContext.Provider>
  );
}

export default App;
