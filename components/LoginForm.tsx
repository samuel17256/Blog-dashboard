"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface LoginData {
  email: string;
  password: string;
}

export default function LoginForm() {
  const [formData, setFormData] = useState<LoginData>({
    email: "",
    password: "",
  });
  const { login } = useAuth();
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      router.push("/"); 
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white shadow-md mt-20 rounded-lg space-y-4"
    >
      <h1 className="text-2xl font-bold text-center mb-4">Login</h1>

      <div className="flex flex-col">
        <label htmlFor="email" className="mb-1 font-semibold text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 focus:outline-none border-gray-300"
          required
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="password" className="mb-1 font-semibold text-gray-700">
          Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 focus:outline-none border-gray-300"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition"
      >
        Login
      </button>

      <p className="text-sm text-center text-gray-600">
        Don't have an account?{" "}
        <Link href="/register" className="text-green-500 hover:underline">
          Register here
        </Link>
      </p>
    </form>
  );
}
