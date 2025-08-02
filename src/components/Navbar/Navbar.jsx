import React from "react";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const current = location.pathname;

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4 py-2">
      <a className="navbar-brand d-flex align-items-center" href="#">
        <img src={logo} width="40" alt="logo" className="me-2" />
        <span className="fw-semibold fs-4">Z-Market</span>
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse justify-content-between" id="mainNav">
        <ul className="navbar-nav mx-auto gap-4">
          {[
            { name: "Shop", path: "/" },
            { name: "Men", path: "/men" },
            { name: "Women", path: "/women" },
            { name: "Kids", path: "/kids" },
          ].map((item) => (
            <li key={item.name} className="nav-item text-center">
              <Link
                to={item.path}
                className={`nav-link fw-medium ${current === item.path ? "text-primary" : ""}`}
              >
                {item.name}
              </Link>
              {current === item.path && (
                <hr
                  className="m-auto mt-1"
                  style={{
                    width: "60%",
                    height: "3px",
                    backgroundColor: "#0d6efd",
                    border: "none",
                    borderRadius: "10px",
                  }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="d-flex align-items-center gap-4 position-relative">
          <Link to="/login" className="btn btn-outline-primary rounded-pill px-4">Login</Link>
          <Link to="/cart" className="position-relative">
            <img src={cart_icon} alt="cart" width="30" />
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: "12px" }}
            >
              0
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}