import React from "react";
import { BiCameraMovie } from "react-icons/bi";
import { FaSearchMinus } from "react-icons/fa";
import { LuWalletCards } from "react-icons/lu";
import { GiHearts } from "react-icons/gi";

export default function Home() {
  return (
    <div className="home">
      <div className="home-content">
     
          <h1 className="home-title">
            <BiCameraMovie /> Welcome to Movie Database
          </h1>
          <p className="home-subtitle">
            Search for your favorite movies and TV series
          </p>
        </div>

        <div className="home-instructions">
          <div className="instruction-card">
            <div className="instruction-icon"><FaSearchMinus /></div>
            <h3>Search</h3>
            
          </div>

          <div className="instruction-card">
            <div className="instruction-icon"><LuWalletCards /></div>
            <h3>Watchlist</h3>
            <p> movies to watch later</p>
          </div>

          <div className="instruction-card">
            <div className="instruction-icon"><GiHearts /></div>
            <h3>Favorites</h3>
            <p>Mark your favorite movies and series</p>
          </div>
        </div>
      </div>
    
  );
}