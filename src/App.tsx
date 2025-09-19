import React, { useState } from "react";
import { usersData } from "./UsersData";
import type { User } from "./UserTypes";
import Card from "./Card";
import Button from "./Button";
import SearchBar from "./SearchBar";
import Dropdown from "./Dropdown";

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(usersData);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  // Controlled form state
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newEmail, setNewEmail] = useState("");

  // Toggle Favorite
  const toggleFavorite = (id: number) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, favorite: !user.favorite } : user
      )
    );
  };

  // Add User
  const addUser = () => {
    if (!newName || !newRole || !newEmail) {
      alert("Please fill all fields!");
      return;
    }

    const newUser: User = {
      id: Date.now(),
      name: newName,
      role: newRole,
      email: newEmail,
      avatar: `https://cdn-icons-png.flaticon.com/512/149/149071.png`,
      favorite: false,
    };

    setUsers((prev) => [...prev, newUser]);

    // clear inputs
    setNewName("");
    setNewRole("");
    setNewEmail("");
  };

  // Filter users
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  // Sort users
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "name-asc") return a.name.localeCompare(b.name);
    if (sort === "name-desc") return b.name.localeCompare(a.name);
    if (sort === "role") return a.role.localeCompare(b.role);
    return 0;
  });

  // Favorites on top
  const finalList = [...sorted].sort(
    (a, b) => Number(b.favorite) - Number(a.favorite)
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">Team Directory</h1>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <SearchBar value={search} onChange={setSearch} />
        <div className="flex gap-10">
          <Dropdown value={sort} onChange={setSort} />
        </div>
      </div>

      {/* Form to Add New User */}
      <div className="bg-gray-100 p-4 rounded-lg mb-6 flex flex-col md:flex-row gap-4 items-center">
        <input
          type="text"
          placeholder="Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/4"
        />
        <input
          type="text"
          placeholder="Role"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/4"
        />
        <input
          type="email"
          placeholder="Email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className="border px-3 py-2 rounded w-full md:w-1/3"
        />
        <Button onClick={addUser}>Add User</Button>
      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {finalList.map((user) => (
          <Card key={user.id} user={user} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    </div>
  );
};

export default App;
