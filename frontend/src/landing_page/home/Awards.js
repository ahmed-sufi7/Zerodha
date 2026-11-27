import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/images/largestBroker.svg" alt="largest Broker" />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>Largest Stock Broker In India</h1>
          <p className="mb-5">
            2+ million zerodha clients contribute over 15% of all retail order
            volumes in India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li>Features and options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct Mutual Funds</li>
                <li>Bonds & Govt. Securities</li>
              </ul>
            </div>
          </div>
          <img src="media\images\pressLogos.png" style={{width:"90%"}}/>
        </div>

      </div>
    </div>
  );
}

export default Awards;
