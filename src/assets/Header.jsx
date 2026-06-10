import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(prev => !prev);
  };

  return (
    <header className="simple-header">
      <div className="header-left">
        <div className="logo">Colla<span className="highlight">B</span>ix</div>
      </div>

      {/* Navigation Links */}
      <nav className="nav-links">
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>

      <div className="dropdown-wrapper">
        <button className="cta-button" onClick={toggleDropdown}>Join Now</button>
        {dropdownOpen && (
          <ul className="dropdown-menu">
            <li><h3>Join as Consultant</h3></li>
            <li><h3>Join as Investor</h3></li>
            <li><h3>Join as Entrepreneur</h3></li>
            <li><h3>Join as Financer</h3></li>
          </ul>
        )}
      </div>
    </header>
  );
};

export default Header;



//function Header(){
  // return(
    //    <header className="Header">React Project
      //  <nav>
        //<ul>
          //<li><a href="#">Home</a></li>
   //       <li><a href="#">Blog</a></li>
   //       <li><a href="#">About</a></li>
    //     <li><a href="#">Contact</a></li>
  //  </ul>
  //  </nav>
  //  <button>Get Started</button>
//</header>

    
   //);


//}

//export default Header;




