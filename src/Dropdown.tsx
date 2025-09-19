import React from "react";

interface DropdownProps {
  value: string;
  onChange: (value: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ value, onChange }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="p-3 border rounded-lg h-[50px]"
    >
      <option value="">Sort by</option>
      <option value="name-asc">Name A–Z</option>
      <option value="name-desc">Name Z–A</option>
      <option value="role">Role</option>
    </select>
  );
};

export default Dropdown;
