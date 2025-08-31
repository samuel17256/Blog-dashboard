"use client";

import React, { ReactNode } from "react";
import Header from "./Header";
import Sidebar from "./SideBar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1 ml-64">
        <Header />
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
