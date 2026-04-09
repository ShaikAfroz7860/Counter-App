import React, { useState } from "react";
 
function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [count, setCount] = useState(0);
 
  const toggleTheme = () => setDarkMode(!darkMode);
 
  const increase = () => setCount(count + 1);
  const decrease = () => {
    if (count > 0) setCount(count - 1);
  };
  const reset = () => setCount(0);
 
  return (
    <div
      className={
        darkMode
          ? "bg-dark text-light vh-100 d-flex justify-content-center align-items-center"
          : "bg-light text-dark vh-100 d-flex justify-content-center align-items-center"
      }
    >
      <div className="card p-4 text-center shadow" style={{ width: "300px" }}>
      
        <h1>Counter App</h1>
 
        <h2 className="display-4 mt-3">{count}</h2>
 
        <button className="btn btn-success m-1" onClick={increase}>
          + Increase
        </button>
 
        <button className="btn btn-danger m-1" onClick={decrease}>
          - Decrease
        </button>
 
        <button className="btn btn-secondary m-1" onClick={reset}>
        Reset
        </button>
        <hr />
        <h5 className="mt-2">
          {darkMode ? "Dark Mode" : "Light Mode"}
        </h5>
 
        <button
          className={
            darkMode
              ? "btn btn-warning mt-2"
              : "btn btn-dark mt-2"
          }
          onClick={toggleTheme}
        >
          Toggle Theme
        </button>
 
      </div>
    </div>
  );
}
 
export default App;