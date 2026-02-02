import React from "react";

const Navbar = () => {
  return (
    <header className="nav-header">
      <div className="link-container">
        <figure>
          <img src="/images/logo.svg" alt="sneakers" />
        </figure>
        <nav>
          <ul className="nav-list">
            <li className="nav-list-item">
              <a href="#" className="nav-link">
                Collections
              </a>
            </li>
            <li className="nav-list-item">
              <a href="#" className="nav-link">
                Men
              </a>
            </li>
            <li className="nav-list-item">
              <a href="#" className="nav-link">
                Women
              </a>
            </li>
            <li className="nav-list-item">
              <a href="#" className="nav-link">
                About
              </a>
            </li>
            <li className="nav-list-item">
              <a href="#" className="nav-link">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="profile-container">
        <figure className="profile-cart-img">
          <img src="/images/icon-cart.svg" alt="" />
        </figure>
        <figure className="profile-img">
          <img src="/images/image-avatar.png" alt="" />
        </figure>
      </div>
    </header>
  );
};

export default Navbar;
