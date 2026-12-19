import "./header.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "./Button/button";
const  Header= ()=>{
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className="header">
            <div className="header-left">
                <img src="/images/brand/logo.png" alt="Logo" className="logo" />
                <div className="header-menu">
                    <i className="bi bi-list" onClick={() => setMenuOpen(prev => !prev)}></i>
                </div>
            </div>
   
    <nav className={`navbar ${menuOpen ? "active" : ""}`}>
        <ul className="nav-list">
          <li>
            <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>

          <li>
            <Link to="/explore" className="nav-link" onClick={() => setMenuOpen(false)}>Explore</Link>
          </li>

          <li>
            <Link to="/categories" className="nav-link" onClick={() => setMenuOpen(false)}>Categories</Link>
          </li>

          <li>
            <Link to="/writers" className="nav-link" onClick={() => setMenuOpen(false)}>Writers</Link>
          </li>
        </ul>
      </nav>
            <div className="header-right">
            <Link to="/search" className="search-button" aria-label="Search" onClick={() => setMenuOpen(false)}><i className="bi bi-search"></i></Link>
            
            <Button to="/login" variant="header-outline"  onClick={() => setMenuOpen(false)}>Login</Button>
          <Button to="/signup" variant="header-primary" onClick={() => setMenuOpen(false)}>Sign up</Button>
           


            </div>
        </header>
    );
}
export default Header;
