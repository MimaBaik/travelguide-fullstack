import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

const SearchBar = ({ variant = "default", placeholder = "Cari destinasi, kuliner, atau kota...", onSearch }) => {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(value);
  };

  return (
    <form className={`search-bar search-bar-${variant}`} onSubmit={handleSubmit}>
      <FaSearch className="search-bar-icon" />
      <input
        type="text"
        className="search-bar-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit" className="btn btn-primary search-bar-btn">
        Cari
      </button>
    </form>
  );
};

export default SearchBar;
