import "./header.css";
import { useState } from "react";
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
   
      <nav className="navbar" style={{clipath: menuOpen && "polygon(0 0, 100% 0, 100% 100%, 0 100%)"}}>
        <ul className="nav-list">
          <li>
            <a href="/" className="nav-link">Home</a>
          </li>

          <li>
            <a href="/explore" className="nav-link">Explore</a>
          </li>

          <li>
            <a href="/categories" className="nav-link">Categories</a>
          </li>

          <li>
            <a href="/writers" className="nav-link">Writers</a>
          </li>
        </ul>
      </nav>
            <div className="header-right">
            <a href="/search" className="search-button"><i className="bi bi-search"></i></a>
Sign            <a href="/login" className="login-button"><button>Login</button></a>
            <a href="/signup" className="signup-button"><button>sign up</button></a>

            </div>
        </header>
    );
}
export default Header;