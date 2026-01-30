import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { fetchMovies } from "../store/slices/moviesSlice";
import { FaSearch } from "react-icons/fa";
import { ImCross } from "react-icons/im";

export default function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (debouncedSearchTerm.trim()) {
      dispatch(fetchMovies({ 
        searchTerm: debouncedSearchTerm, 
        page: 1 
      }));
      navigate("/search");
    }
  }, [debouncedSearchTerm, dispatch, navigate]);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleClear = () => {
    setSearchTerm("");
    navigate("/");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
    dispatch(fetchMovies({ 
        searchTerm: searchTerm.trim(), 
        page: 1 
      }));
      navigate("/search");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search movies..."
        className="search-input"
      />
      {searchTerm && (
        <button 
          type="button" 
          onClick={handleClear} 
          className="clear-button"
        >
         <ImCross />
        </button>
      )}
      <button type="submit" className="search-button">
        <FaSearch />
      </button>
    </form>
  );
}