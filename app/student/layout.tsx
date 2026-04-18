import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-purple-50/20">
      <Sidebar role="student" />
      <div className="flex-1 flex flex-col">
        <Navbar role="student" />
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
