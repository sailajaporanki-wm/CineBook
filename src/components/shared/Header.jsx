function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <a href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">▶</span>
          CineBook
        </a>

        <nav className="navlist">
          <a href="/" className="active">Home</a>
          <a href="/movies">Movies</a>
          <a href="/bookings">My Bookings</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
