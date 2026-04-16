import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Uppercase Converter</h2>

        <input
          type="text"
          placeholder="Type here..."
          value={text}
          onChange={handleChange}
        />

        <div className="output">
          {text ? text.toUpperCase() : "Converted text will appear here"}
        </div>
      </div>
    </div>
  );
}

export default App;