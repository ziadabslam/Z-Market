import React from 'react';
import hand_icon from '../Assets/hand_icon.png';
import arrow from '../Assets/arrow.png';
import hero_image from '../Assets/hero_image.png';

export default function Hero() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Section */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="text-uppercase fw-bold text-primary mb-3">New Arrivals Only</h2>

            <div className="d-flex align-items-center mb-2">
              <p className="mb-0 me-2 fs-5">New</p>
              <img src={hand_icon} alt="hand" width="30" />
            </div>

            <p className="fs-3 fw-semibold mb-1">Collections</p>
            <p className="fs-4 text-muted mb-4">For Everyone</p>

            <button className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 rounded-pill">
              Latest Collection
              <img src={arrow} alt="arrow" width="20" />
            </button>
          </div>

          {/* Right Section */}
          <div className="col-md-6 text-center">
            <img
              src={hero_image}
              alt="hero"
              className="img-fluid"
              style={{ maxHeight: "450px", objectFit: "contain" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}