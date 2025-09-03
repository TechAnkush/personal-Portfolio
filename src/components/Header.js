import React from 'react';
import {Link} from "react-router-dom";
import {FaInstagram} from 'react-icons/fa';
import {FaLinkedin} from 'react-icons/fa';
import {BsFacebook} from 'react-icons/bs';


const Header = () => {
  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top bg-dark border-bottom border-bottom-dark" data-bs-theme="dark">
  <div className="container-fluid" style={{marginLeft:"15px"}}>
    <div className="navbar-brand" to="#"><b>Portfolio.</b></div>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo02" style={{fontSize:"18px",fontWeight:"bold"}}>
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item" style={{marginLeft:"400px"}}>
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/Education">Education</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/Projects">Projects</Link>
        </li>
        <li className="nav-item">
          <Link class="nav-link active" to="/Skill">Skill</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link active" to="/Contact">Contact</Link>
        </li>
      </ul>
         <Link to="https://instagram.com/itz_ankush.1?igshid=MzNlNGNkZWQ4Mg=="><FaInstagram style={{color:"white",fontSize:"22px",marginRight:"8px"}}/></Link>

         <Link to="https://www.linkedin.com/in/ankush-singh-b224a0261"><FaLinkedin style={{color:"white",fontSize:"22px",marginRight:"8px"}}/></Link>

        <Link to="https://www.facebook.com/"><BsFacebook style={{color:"white",fontSize:"22px",marginRight:"27px"}}/></Link>
    </div>
  </div>
</nav> 
  </div>
    
  )
}

export default Header;
