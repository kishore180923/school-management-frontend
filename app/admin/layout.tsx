import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <Sidebar role="admin" />
      <div className="flex-1 flex flex-col">
        <Navbar role="admin" />
        <main className="p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
