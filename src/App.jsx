import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>This is Header</h1>
      <h1>This is Section</h1>
      <h1>This is Footer</h1>
    </div>
  );
}

export default App;
