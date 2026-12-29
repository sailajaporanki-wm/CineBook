import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">▶</span>
          CineBook
        </Link>

        {/* NavLink adds the "active" class to the link for the current page. */}
        <nav className="navlist">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/movies">Movies</NavLink>
          <NavLink to="/bookings">My Bookings</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
