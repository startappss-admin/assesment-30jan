import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchBar from './SearchBar';
import { useSelector } from 'react-redux';
import { MdMovie } from "react-icons/md";


export default function Header() {
  const location = useLocation();
  const { watchlist, favorites } = useSelector((state) => state.user);
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
         <MdMovie /> Movie 
        </Link>

        <div className="header-search">
          <SearchBar />
    </div>

        <nav className="header-nav">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
                     Home
          </Link>
          
          <Link to="/watchlist" className={`nav-link ${isActive('/watchlist')}`}>
            Watchlist
      {watchlist.length > 0 && (
      <span className="nav-badge">{watchlist.length}</span>
            )}
          </Link>
          
          <Link to="/favorites" className={`nav-link ${isActive('/favorites')}`}>
            Favorites
            {favorites.length > 0 && (
              <span className="nav-badge">{favorites.length}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

