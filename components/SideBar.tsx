"use client";

import { FaHome, FaPen, FaCog, FaUserPlus, FaSignOutAlt } from "react-icons/fa";
import Link from "next/link";
import { useAuth } from "../context/AuthContext"; // relative path

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-green-900 text-white fixed h-screen flex flex-col p-6 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-8">TechiFy</h2>

      <nav className="flex flex-col gap-4 flex-1">
        <Link href="/" className="flex items-center gap-3 hover:text-green-700 hover:bg-green-100 p-2 rounded">
          <FaHome /> Dashboard
        </Link>
        <Link href="/posts" className="flex items-center gap-3 hover:text-green-700 hover:bg-green-100 p-2 rounded">
          <FaPen /> Posts
        </Link>

        {user && (
          <Link href="/manage" className="flex items-center gap-3 hover:text-green-700 hover:bg-green-100 p-2 rounded">
            <FaCog /> Manage Blog
          </Link>
        )}
      </nav>

      {!user && (
        <Link
          href="/register"
          className="mt-6 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-600 transition"
        >
          <FaUserPlus /> Register
        </Link>
      )}

      {user && (
        <button
          onClick={logout}
          className="mt-6 flex items-center justify-center gap-2 bg-red-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <FaSignOutAlt /> Logout
        </button>
      )}
    </aside>
  );
}
