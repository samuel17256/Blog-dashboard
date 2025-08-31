"use client";

import { FaHome, FaPen, FaCog, FaUserPlus } from "react-icons/fa";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-green-900 text-white fixed h-screen flex flex-col p-6 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-8">TechiFy</h2>

      <nav className="flex flex-col gap-4 flex-1">
        <Link href="/" className="flex items-center gap-3 hover:text-green-700 hover:bg-green-100 p-2 rounded">
          <FaHome /> Home
        </Link>
        <Link href="/posts" className="flex items-center gap-3 hover:text-green-700 hover:bg-green-100 p-2 rounded">
          <FaPen /> Posts
        </Link>
        <Link href="/manage" className="flex items-center gap-3 hover:text-green-700 hover:bg-green-100 p-2 rounded">
          <FaCog /> Manage Blog
        </Link>
      </nav>

      <Link
        href="/register"
        className="mt-6 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-600 transition"
      >
        <FaUserPlus /> Register
      </Link>
    </aside>
  );
}
