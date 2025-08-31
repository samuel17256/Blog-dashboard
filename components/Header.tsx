"use client";

import { FaUserCircle } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex items-center justify-between w-full bg-white shadow-md px-6 py-4">
      <h1 className="text-xl font-bold text-gray-800">Hello User</h1>
      <FaUserCircle className="text-3xl text-gray-600 cursor-pointer" />
    </header>
  );
}
