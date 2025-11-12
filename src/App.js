import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import './css/index.css'

function App() {
  return (
    <div className="App">
      <h1>Application ToDo avec Redux</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
