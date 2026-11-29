import React from "react";

function Universe() {
  return (
    <div className="container mt-5 ">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p className="mt-2">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>
      <div className="row text-center mt-3">
        <div className="col-4 p-3">
          <img src="media/images/smallcaseLogo.png" />
          <p className="text-small text-muted mt-2">Thematic investment platform </p>
        </div>
        <div className="col-4 p-3">
          <img src="media/images/streakLogo.png" style={{width: "30%"}}/>
          <p className="text-small text-muted mt-2">Algo and strategy platform </p>
        </div>
        <div className="col-4 p-3">
          <img src="media/images/sensibullLogo.svg" style={{width: "50%"}}/>
          <p className="text-small text-muted mt-2">Options trading platform</p>
        </div>
      </div>
      <div className="row text-center">
        <div className="col-4 p-3">
          <img src="media/images/zerodhaFundhouse.png" style={{width: "45%"}}/>
          <p className="text-small text-muted mt-2">Asset management</p>
        </div>
        <div className="col-4 p-3">
          <img src="media/images/goldenpiLogo.png" />
          <p className="text-small text-muted mt-2">Bonds trading platform</p>
        </div>
        <div className="col-4 p-3">
          <img src="media/images/dittoLogo.png" style={{width: "30%"}}/>
          <p className="text-small text-muted mt-2">Insurance</p>
        </div>
        <button className='p-2 btn btn-primary fs-5 mt-3 mb-5' style={{width: "20%", margin: "0 auto"}}>Sign up for free</button>
      </div>
    </div>
  );
}

export default Universe;
