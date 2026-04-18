"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Settings, 
  LogOut,
  GraduationCap,
  Library,
  Clock,
  ClipboardCheck,
  CreditCard,
  Trophy,
  CalendarClock,
  Megaphone,
  Calendar,
  BarChart3,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface SidebarProps {
  role: "admin" | "teacher" | "student";
}

const navItems = {
  admin: [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Students Management", href: "/admin/students", icon: GraduationCap },
    { name: "Teachers Management", href: "/admin/teachers", icon: Users },
    { name: "Classes & Sections", href: "/admin/classes", icon: Library },
    { name: "Timetable", href: "/admin/timetable", icon: Clock },
    { name: "Attendance", href: "/admin/attendance", icon: ClipboardCheck },
    { name: "Fees Management", href: "/admin/fees", icon: CreditCard },
    { name: "Exams & Results", href: "/admin/exams", icon: Trophy },
    { name: "Notes / Materials", href: "/admin/notes", icon: BookOpen },
    { name: "Leave Management", href: "/admin/leave", icon: CalendarClock },
    { name: "Announcements", href: "/admin/announcements", icon: Megaphone },
    { name: "Calendar", href: "/admin/calendar", icon: Calendar },
    { name: "Reports & Analytics", href: "/admin/reports", icon: BarChart3 },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ],
  teacher: [
    { name: "Dashboard", href: "/teacher/dashboard", icon: LayoutDashboard },
    { name: "My Classes", href: "/teacher/classes", icon: BookOpen },
    { name: "Settings", href: "/teacher/settings", icon: Settings },
  ],
  student: [
    { name: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
    { name: "My Courses", href: "/student/courses", icon: BookOpen },
    { name: "Settings", href: "/student/settings", icon: Settings },
  ],
};

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const items = navItems[role];

  const handleSignOut = () => {
    router.push("/login");
  };

  return (
    <aside 
      className={cn(
        "bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen flex flex-col sticky top-0 transition-all duration-300 ease-in-out group",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full p-1.5 text-gray-500 hover:text-blue-600 shadow-md z-50 transition-all hover:scale-110 cursor-pointer"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className={cn("p-6 flex items-center transition-all", isCollapsed ? "justify-center p-4" : "gap-3")}>
        <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400">
          <GraduationCap size={32} className="shrink-0" />
          {!isCollapsed && <span className="font-bold text-xl whitespace-nowrap overflow-hidden">EduSmart</span>}
        </div>
      </div>

      <nav 
        className={cn(
          "flex-1 px-3 space-y-1 custom-scrollbar pt-2",
          isCollapsed ? "overflow-visible" : "overflow-y-auto overflow-x-hidden"
        )}
      >
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-lg text-sm font-medium transition-all group/item relative h-11",
                isActive 
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 shadow-sm" 
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100",
                isCollapsed ? "justify-center px-0" : "px-3 gap-3"
              )}
            >
              <item.icon size={22} className={cn("shrink-0 transition-transform", isActive && "scale-110")} />
              {!isCollapsed && <span className="whitespace-nowrap overflow-hidden">{item.name}</span>}
              
              {/* Tooltip for collapsed mode */}
              {isCollapsed && (
                <div className="absolute left-[calc(100%+0.5rem)] px-3 py-2 bg-gray-900 dark:bg-gray-800 text-white text-xs font-semibold rounded-lg opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-200 whitespace-nowrap z-[9999] shadow-2xl pointer-events-none translate-x-1 group-hover/item:translate-x-0">
                  {item.name}
                  <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 border-y-[6px] border-y-transparent border-r-[6px] border-r-gray-900 dark:border-r-gray-800" />
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={cn("p-4 border-t border-gray-200 dark:border-gray-800", isCollapsed ? "px-2 overflow-visible" : "px-4")}>
        <button 
          onClick={handleSignOut}
          className={cn(
            "flex items-center rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer relative group/logout h-11 w-full",
            isCollapsed ? "justify-center px-0" : "px-3 gap-3"
          )}
        >
          <LogOut size={22} className="shrink-0" />
          {!isCollapsed && <span>Sign Out</span>}
          
          {isCollapsed && (
            <div className="absolute left-[calc(100%+0.5rem)] px-3 py-2 bg-red-600 text-white text-xs font-semibold rounded-lg opacity-0 invisible group-hover/logout:opacity-100 group-hover/logout:visible transition-all duration-200 whitespace-nowrap z-[9999] shadow-2xl translate-x-1 group-hover/logout:translate-x-0">
              Sign Out
              <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 border-y-[6px] border-y-transparent border-r-[6px] border-r-red-600" />
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
