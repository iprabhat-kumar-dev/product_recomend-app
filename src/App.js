
import './App.css';
//import React from "react";
import React, { useState } from "react";
import { products } from "./products";
import { getRecommendations } from "./api";


function App() {
  const [input, setInput] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const handleSubmit = async () => {
    const recs = await getRecommendations(input, products);
    setRecommendations(recs);
  };


  return (

    <div style={{ padding: "20px" }}>
      <h1>AI Product Recommendation System</h1>

      <input
        type="text"
        placeholder="Enter preference (e.g. phone under $500)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleSubmit}>Get Recommendations</button>

      <h2>Recommended Products:</h2>
      <ul>
        {recommendations.map((p) => (
          <li key={p.id}>{p.name} - ${p.price}</li>
        ))}
      </ul>
    </div>




   /* <div className="App">
     <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
       
        <div style={{ padding: "20px" }}>
      <h1>AI Product Recommendation System</h1>
    </div>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
         
        </a>
      </header>
    </div>  */

    
  );
}

export default App;
