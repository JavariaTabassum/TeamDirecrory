import React from "react";
import type { User } from "./UserTypes";

interface CardProps {
  user: User;
  onToggleFavorite: (id: number) => void;
}

const Card: React.FC<CardProps> = ({ user, onToggleFavorite }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center">
      <img src={user.avatar} height={170}
      />
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-gray-500">{user.role}</p>
      <p className="text-sm text-gray-400">{user.email}</p>
      <button
        onClick={() => onToggleFavorite(user.id)}
        className={`mt-3 px-3 py-1 rounded-lg ${
          user.favorite ? "bg-yellow-400" : "bg-gray-200"
        }`}
      >
        {user.favorite ? "★ Favorite" : "☆ Favorite"}
      </button>
    </div>
  );
};

export default Card;
