import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import SearchBar from "./SearchBar";

export default function Header() {
  const favorites = useSelector((state) => state.user.favorites);
  const watchlist = useSelector((state) => state.user.watchlist);
  return (
    <header className="header">
      <div className="nav-container">
        <SearchBar />
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => (isActive ? "active" : "")}>Favorites ({favorites.length})</NavLink>
          <NavLink to="/watchlist" className={({ isActive }) => (isActive ? "active" : "")}>Watchlist ({watchlist.length})</NavLink>
        </nav>
      </div>
    </header>
  );
}
