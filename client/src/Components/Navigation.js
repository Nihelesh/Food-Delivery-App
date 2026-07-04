import React from "react";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();
  
  const handleHome = (e) => {
    e.preventDefault();
    navigate("/");
  };

  const handleOrder = (e) => {
    e.preventDefault();
    navigate("/menu");
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    navigate("/signup");
  };

  return (
    <>
      <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img
              src="https://static.vecteezy.com/system/resources/previews/011/157/909/original/pizzeria-emblem-on-blackboard-pizza-logo-template-emblem-for-cafe-restaurant-or-food-delivery-service-vector.jpg"
              alt="Avatar Logo"
              className="rounded-pill mx-2"
              width={40}
            />
            <strong>Pizza</strong>- Fresh & Tasty
          </a>
          <ul className="navbar-nav">
            <li className="nav-item p-1">
              <button
                className="btn btn-basic nav-link active"
                onClick={handleHome}
              >
                Home
              </button>
            </li>
            <li className="nav-item p-1">
              <button
                className="btn btn-basic nav-link active"
                onClick={handleOrder}
              >
                Menu
              </button>
            </li>
            <li className="nav-item p-1">
              <button
                className="btn btn-basic nav-link active"
                onClick={handleSignUp}
              >
                Sign Up
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navigation;