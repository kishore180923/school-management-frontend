import Link from "next/link";
import { GraduationCap, ShieldCheck, UserCog, User } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
              <GraduationCap size={48} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            EduSmart <span className="text-blue-600">LMS</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Welcome to the modern school management system. Please select your portal to continue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              role: "Admin",
              href: "/login?role=Admin",
              icon: ShieldCheck,
              color: "text-blue-600",
              bgColor: "bg-blue-50",
              description: "Manage system users, classes, and overall school operations."
            },
            {
              role: "Teacher",
              href: "/login?role=Teacher",
              icon: UserCog,
              color: "text-green-600",
              bgColor: "bg-green-50",
              description: "Access your classes, manage assignments, and track students."
            },
            {
              role: "Student",
              href: "/login?role=ST1",
              icon: User,
              color: "text-purple-600",
              bgColor: "bg-purple-50",
              description: "View your courses, progress, and upcoming deadlines."
            },
          ].map((portal) => (
            <Link 
              key={portal.role} 
              href={portal.href}
              className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`${portal.bgColor} ${portal.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <portal.icon size={28} />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{portal.role} Portal</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {portal.description}
              </p>
              <div className="flex items-center text-sm font-semibold text-blue-600">
                Enter Portal 
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-400">
            Powered by EduSmart Tech &copy; 2026. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
