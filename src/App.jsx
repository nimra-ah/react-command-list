import axios from "axios";
import { useState } from "react";

function App() {
  const [message, setMessage] = useState("Click a button");

  // fetch + async + await
  const getWithFetch = async () => {
    try {
      setMessage("Loading...");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users/1",
      );

      const data = await response.json();

      setMessage(`Fetch: ${data.name}`);
    } catch (error) {
      setMessage("Fetch failed");
    }
  };

  // axios + async + await
  const getWithAxios = async () => {
    try {
      setMessage("Loading...");

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users/2",
      );

      setMessage(`Axios: ${response.data.name}`);
    } catch (error) {
      setMessage("Axios failed");
    }
  };

  // Promise + then + catch + finally
  const promiseExample = () => {
    setMessage("Loading...");

    new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("Promise completed!");
      }, 1000);
    })
      .then((result) => {
        setMessage(result);
      })
      .catch(() => {
        setMessage("Promise failed");
      })
      .finally(() => {
        console.log("Promise finished");
      });
  };

  return (
    <div>
      <h1>API & Promise Example</h1>

      <p>{message}</p>

      <button onClick={getWithFetch}>Fetch API</button>

      <button onClick={getWithAxios}>Axios</button>

      <button onClick={promiseExample}>Promise</button>
    </div>
  );
}

export default App;
