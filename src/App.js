import './App.css';
//import React from "react";
import Countries from "./Countries.jsx";

function App() {
  return (
    <div className="App" style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", paddingTop: "15px" }}>
         :--X-Countries--:
      </h1>
      <Countries/>
    </div>
  );
}

export default App;
