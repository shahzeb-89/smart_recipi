import React from "react";

const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <input
      type="text"
      placeholder="Search recipes..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      className="p-2 rounded border border-gray-300 flex-grow"
    />
  );
};

export default SearchBar;
