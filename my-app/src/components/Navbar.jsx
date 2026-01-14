import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Left Section */}
        <div className="navbar-left">
          <h1 className="logo">NETFLIX</h1>
          <ul className="nav-menu">
            <li>Home</li>
            <li>TV shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li>My List</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn">🔔</button>

          {/* ✅ Link to Signup Page */}
          <Link to="/Signup">
            <button className="profile-btn">👤 ▼</button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
