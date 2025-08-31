"use client";

import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between w-full bg-white shadow-md px-6 py-4">
      <h1 className="text-xl font-bold text-gray-800">
        Hello {user ? user.name : "Guest"}
      </h1>
      <span className="text-gray-600 flex items-center gap-1">
        <FaUserCircle
          className="text-3xl text-gray-600 cursor-pointer"
          title={user?.name}
        />
        {user ? user.email : "guest@example.com"}

      </span>
    </header>
  );
}
