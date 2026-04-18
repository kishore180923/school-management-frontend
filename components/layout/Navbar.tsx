"use client";

import React from "react";
import { Bell, Search, User } from "lucide-react";

interface NavbarProps {
  role: string;
}

import { ThemeToggle } from "./ThemeToggle";

export function Navbar({ role }: NavbarProps) {
  return (
    <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-8 flex items-center justify-between sticky top-0 z-10 transition-colors">
      <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-full w-96 border border-gray-100 dark:border-gray-700">
        <Search size={18} className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search..." 
          className="bg-transparent border-none outline-none text-sm w-full dark:text-gray-200"
        />
      </div>

      <div className="flex items-center gap-6">
        <ThemeToggle />
        
        <button className="relative text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-gray-200 dark:border-gray-800 pl-6 space-x-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">John Doe</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{role} Account</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}
