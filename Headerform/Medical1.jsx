import React from "react";
import "./Medical1.css";

function Medical() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <h1>HealthyLife Medical Center</h1>
        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Doctors</a>
          <a href="#">Contact</a>
          <a href="#">Help</a>
        </nav>
      </header>

      {/* Main / Loading Section */}
      <main className="main">
        <h2>Welcome to HealthyLife Medical Services</h2>
        <p>Your Health, Our Priority</p>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 HealthyLife Medical Center | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default Medical;
