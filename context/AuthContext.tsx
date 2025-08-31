"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import toast from "react-hot-toast";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("https://test.blockfuselabs.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      setUser({ id: data.user.id, name: data.user.name, email: data.user.email });

      if (data.token) localStorage.setItem("token", data.token);
      toast.success("Login successful!");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const logout = () => {
    setUser(null);
    toast.success("Logout successful!");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext)!;
}
