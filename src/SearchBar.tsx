import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search by name or role..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full md:w-1/2  border rounded-lg mb-4 p-3"
    />
  );
};

export default SearchBar;
