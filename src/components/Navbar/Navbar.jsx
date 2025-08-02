import React from 'react'
import './Navbar.css'


const Navbar = () => {

     return (


    <div>
    <nav className="navbar">
    <div className="navbar-left">
      <img src="src/assets/Mudra-Logo.jpg" alt="Logo" class="logo" />
      <span className="brand">NTS Mudra</span>
    </div>
    <ul className="navbar-menu">
      <li>Home</li>
      <li>Wallet</li>
      <li>Tasks</li>
      <li>Games</li>
      <li className="active">Services</li>
      <li>Profile</li>
    </ul>
    <div className="navbar-right">
      <img src="src/assets/profile.jpg" alt="" class="user-icon" />
    </div>
  </nav>
      
    </div>
    
  )
}

export default Navbar