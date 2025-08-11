import React from "react";
import ".//App.css";

function App() {
  return (
    <>
      <header>
        <button className="link-style">About</button>

        <a href="#">Store</a>
        <a href="#">Preferences</a>
        <a href="#">person</a>
      </header>

      <main>
        <h1>Foogle</h1>
        <div className="search-bar">
          <label>Search   </label>
          <input type="text" placeholder="Search..." />
          <div>
            <button>Search</button>
            <button>Image Search</button>
          </div>
        </div>
      </main>

      <footer>
        © 2025 Foogle
      </footer>
    </>
  );
}

export default App;



