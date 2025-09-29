import React, { useState } from "react";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };


  const pageStyle = {
    backgroundColor: theme === "light" ? "white" : "black",
    color: theme === "light" ? "black" : "white",
    height: "100vh",
    transition: "0.10s",
    
  };

  return (
    <div style={pageStyle}>
      <h1>{theme.toUpperCase()} THEME</h1>
      <button onClick={toggleTheme}>
        {theme === "light" ? "Dark" : "Light"} Theme
      </button>
    </div>
  );
}

export default App;