import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-pink-50/20">
      <Sidebar role="teacher" />
      <div className="flex-1 flex flex-col">
        <Navbar role="teacher" />
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
