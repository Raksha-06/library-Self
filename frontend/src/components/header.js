// /////////////////////////////////
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/logo.png";
import "../assets/styles/header.css"; // Make sure the CSS is correctly imported
import { useNavigate } from "react-router-dom";
import HandleLogout from "../assets/auth/logout";
function searchTerm() {
  const input = document.getElementById("search").value.toLowerCase();
  const items = document.querySelectorAll("#results li");

  items.forEach(function (item) {
    if (item.textContent.toLowerCase().includes(input)) {
      item.classList.add("visible");
    } else {
      item.classList.remove("visible");
    }
  });
}

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState(""); // State to manage search input

  // Define navLinks before calling it
  const navLinks = () => {
    // console.log(location.pathname);
    if (
      location.pathname.startsWith("/signIn") ||
      location.pathname === "/user/signUp"
    ) {
      return (
        <header className="header">
          <a href="/">
            <img src={logo} alt="logo" id="logoFix" />
          </a>
        </header>
      );
    } else if (location.pathname === "/") {
      return (
        <header className="header">
          <nav className="nav-wrapper">
            <a href="/">
              <img src={logo} alt="logo" />
            </a>
            <ul className="homeNav">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#rentBook">Rent a Book</a>
              </li>
              <li>
                <a href="#categories">Categories</a>
              </li>
              <li>
                <a href="#aboutUs">About Us</a>
              </li>
              <li>
                <a href="#contactUs">Contact Us</a>
              </li>
              <li>
                <Link id="login" to="/signIn">
                  Log In / Sign Up
                </Link>
              </li>
            </ul>
          </nav>
        </header>
      );
    } else {
      return (
        <header className="header">
          <nav className="nav-wrapper">
            <div className="logoFix">
              <img src={logo} alt="logo" />
            </div>
            <ul className="homeNav">
              <li>
                <input
                  className="searchbar-dashBoard"
                  type="text"
                  id="search"
                  placeholder="🔍 Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)} // Update search term
                />
              </li>
              <li>
                <Link to={"/user/searchMore"}>
                  <i className="fas fa-filter"></i>Search More
                </Link>
              </li>
              <li>
                <Link to={"/user/HomeDashboard"}>
                  <i className="fas fa-home"></i>
                </Link>
              </li>
              <li>
                <Link to={"/user/likes"}>
                  <i className="fas fa-heart"></i> Likes
                </Link>
              </li>
              <li>
                <Link to={"/user/cart"}>
                  <i className="fas fa-shopping-cart"></i> cart
                </Link>
              </li>
              <li>
                <Link to="/user/rentals">
                  <i className="fas fa-bookmark"></i> My rentals
                </Link>
              </li>
              <li>
                <Link to="/user/myOrders">
                  <i className="fas fa-box"></i> My Orders
                </Link>
              </li>
              <li>
                <Link to={"/user/profile"}>
                  <i className="fas fa-user"></i> profile
                </Link>
              </li>
              <li>
                <Link to={"/"} onClick={(e) => HandleLogout(e, navigate)}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </Link>
              </li>
            </ul>
          </nav>
        </header>
      );
    }
  };
  return <>{navLinks()}</>;
};

export default Header;
