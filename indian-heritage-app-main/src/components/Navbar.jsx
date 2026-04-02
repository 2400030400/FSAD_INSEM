import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Indian Heritage</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/monuments">Monuments</Link>
        <Link to="/tours">Virtual Tours</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;