import React from "react";
import "./Medical.css";


function Medical() {
  return (
    <div>
      {/* Header */}
      <header className="header">

        <nav className="nav">
          <a href="#">HOME</a>
          <a href="#">UBER CLONE</a>
          <a href="#">GOJEK CLONE</a>
          <a href="#">GRAB CLONE</a>
          <a href="#">SUPER SERVICE APP</a>
          <a href="#">DELIVERY APPS</a>
          <a href="#">MORE PRODUCTS</a>
          <a href="#">OUR CLIENTS</a>
          <a href="#">ABOUT US</a>
        </nav>
        {/* <button className="enquire-btn">ENQUIRE NOW</button> */}
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>ALL IN ONE MEDICAL APP DEVELOPMENT SERVICES</h1>
          <h3>
            LAUNCH A POWERFUL ON DEMAND HEALTHCARE APP AND TAKE HEALTHCARE
            SERVICES TO THE NEXT LEVEL!
          </h3>
          <p>
            All in One Medical App is a Life-enriching App for your Users!
            Whether your Users wish to Connect with a Well-experienced Doctor
            near them via Video Call, Buy Prescribed Medicines Online, or Book
            an Appointment with their Pet’s Vet, this App enables them to Book
            Top-notch Medical Services with just A Few Taps on the Screen.
          </p>
          <p>
            So, let your Users Experience the Convenience of getting Premier
            Medical Services right to their Doorstep. Launch this Pre-built,
            Feature-rich App in your Region in less than a Week! Loaded with
            Multiple Payment Modes, Real-Time Tracking on the Map, In-app
            Calling, Smart Login, and much more, this all in one Medical App is
            the Quickest way to Grow the Business, Succeed, and Make Money!
          </p>
          {/* <div className="buttons">
            <button className="btn">Live Demo</button>
            <button className="btn">Application Flow</button>
            <button className="btn">Pricing</button>
            <button className="btn">Buy Now</button>
          </div> */}
        </div>

        {/* <div className="hero-image">
          <img src={doctorImg} alt="Doctor" className="doctor" />
          <img src={mobileImg} alt="App Screenshot" className="mobile" />
        </div> */}
      </section>
    </div>
  );
}

export default Medical;
