import React, { Suspense, lazy } from "react";
import { Routes, Route, Link } from "react-router-dom";

const Home = () => (
  <div>
    <h2>Home Page</h2>
    <img src="https://via.placeholder.com/300x200?text=Home+Image" alt="Home" />
  </div>
);

const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <Suspense fallback={<h3>Loading...</h3>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;