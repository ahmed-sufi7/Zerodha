import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="py-5 px-3" id="supportWraper">
        <h5>Support Portal</h5>
        <a href="">Track Tickets</a>
      </div>
      <div className="row pb-5 mb-5" id="supportWraper">
        <div className="col-6 pb-5">
          <h1 className="fs-3 mb-3">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input
            className=" mb-3"
            placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
          />
          <br />
          <a href="">Track account opening</a> &nbsp; &nbsp;&nbsp;&nbsp;
          <a href="">Track segment activation</a>
          <br />
          <a href="">Intraday margins</a>&nbsp;&nbsp;&nbsp;&nbsp;
          <a href="">Kite user manual</a>
        </div>
        <div className="col-1 "></div>
        <div className="col-5">
          <h1 className="fs-3">Featured</h1>
          <a href="">1. Current Takeovers and Delisting - January 2024</a>{" "}
          <br />
          <a href="">2. Latest Intraday leverages - MIS & CO</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
