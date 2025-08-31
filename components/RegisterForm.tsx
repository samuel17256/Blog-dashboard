"use client";

import React, { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

interface FormData {
  name: string;
  email: string;
  password: string;
  team_name: string;
}

const RegisterForm: React.FC = () => {
  const teams = ["404", "Pull Request", "Elon", "Phoenix", "Titans"];
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    team_name: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(
        "https://test.blockfuselabs.com/api/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) throw new Error("Failed to register user");

      const data = await response.json();
      console.log("User registered:", data);
      toast.success("Registration successful!");
      // setFormData({
      //   name: "",
      //   email: "",
      //   password: "",
      //   team_name: "",
      // });
      localStorage.setItem("user", JSON.stringify(data));
    } catch (error) {
      console.error("Error:", error);
      toast.error("Registration failed. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Register
        </h1>

        <div className="mb-4">
          <label
            htmlFor="name"
            className="block text-gray-700 font-medium mb-1"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-1"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-1"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
            required
          />
        </div>

        <div className="flex flex-col mb-4">
          <label
            htmlFor="team_name"
            className="mb-1 font-semibold text-gray-700"
          >
            Team
          </label>
          <select
            id="team_name"
            name="team_name"
            value={formData.team_name}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 focus:outline-none border-gray-300"
          >
            <option value="" disabled>
              Select a team
            </option>
            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition duration-300"
        >
          Register
        </button>

        {/* Link to login */}
        <p className="text-sm mt-3 text-center text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-green-500 hover:underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
